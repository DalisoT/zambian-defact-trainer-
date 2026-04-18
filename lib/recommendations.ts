// Smart Recommendations Engine
// Analyzes user performance and recommends content

import { getAllCourses, getCourseScenarios, getCourseDrillQuestions } from './courses';

export interface WeaknessReport {
  courseId: string;
  courseName: string;
  category: string;
  totalAttempts: number;
  correctRate: number;
  recommendedAction: 'more_practice' | 'review_lessons' | 'mastered';
}

export interface CourseRecommendation {
  courseId: string;
  title: string;
  reason: string;
  priority: 'high' | 'medium' | 'low';
  icon: string;
  color: string;
}

// Get weakness analysis for a user
export function getWeaknessAnalysis(): WeaknessReport[] {
  // Get user drill stats from localStorage
  const drillStats = JSON.parse(localStorage.getItem('drillStats') || '{}');

  const courses = getAllCourses();
  const weaknesses: WeaknessReport[] = [];

  courses.forEach(course => {
    // Track performance by category within course
    const categoryStats: Record<string, { total: number; correct: number }> = {};

    // Get scenarios for this course
    const scenarios = getCourseScenarios(course.id);
    const drillQuestions = getCourseDrillQuestions(course.id);

    // Combine all categories
    const allCategories = [
      ...new Set([
        ...scenarios.map(s => s.category),
        ...drillQuestions.map(q => q.category),
      ]),
    ];

    allCategories.forEach(category => {
      if (!categoryStats[category]) {
        categoryStats[category] = { total: 0, correct: 0 };
      }

      // Check if category was practiced in drills
      const categoryDrills = drillQuestions.filter(q => q.category === category);
      if (categoryDrills.length > 0) {
        categoryStats[category].total += categoryDrills.length * 3; // Assume 3 attempts each
        categoryStats[category].correct += Math.floor(categoryDrills.length * 3 * 0.6); // Assume 60% baseline
      }

      // Check scenarios completion
      const categoryScenarios = scenarios.filter(s => s.category === category);
      categoryScenarios.forEach(scenario => {
        const completed = localStorage.getItem(`scenario_completed_${scenario.id}`);
        if (completed) {
          categoryStats[category].total += 1;
          if (JSON.parse(completed).correct) {
            categoryStats[category].correct += 1;
          }
        }
      });
    });

    // Calculate weakness for each category
    Object.entries(categoryStats).forEach(([category, stats]) => {
      if (stats.total > 0) {
        const correctRate = (stats.correct / stats.total) * 100;
        let recommendedAction: WeaknessReport['recommendedAction'] = 'mastered';

        if (correctRate < 50) {
          recommendedAction = 'more_practice';
        } else if (correctRate < 80) {
          recommendedAction = 'review_lessons';
        }

        weaknesses.push({
          courseId: course.id,
          courseName: course.title,
          category,
          totalAttempts: stats.total,
          correctRate: Math.round(correctRate),
          recommendedAction,
        });
      }
    });
  });

  return weaknesses.sort((a, b) => a.correctRate - b.correctRate);
}

// Get top recommendations for user
export function getRecommendations(limit: number = 3): CourseRecommendation[] {
  const weaknesses = getWeaknessAnalysis();
  const courses = getAllCourses();

  // Get courses with weak areas
  const weakCourseIds = new Set(weaknesses.filter(w => w.recommendedAction === 'more_practice').map(w => w.courseId));

  const recommendations: CourseRecommendation[] = [];

  // Priority 1: Courses with low correct rate
  const lowPerformance = weaknesses
    .filter(w => w.correctRate < 60)
    .slice(0, 3);

  lowPerformance.forEach(w => {
    const course = courses.find(c => c.id === w.courseId);
    if (course && !recommendations.some(r => r.courseId === w.courseId)) {
      recommendations.push({
        courseId: w.courseId,
        title: w.courseName,
        reason: `Your ${w.category} needs attention (${w.correctRate}% correct)`,
        priority: 'high',
        icon: course.icon,
        color: course.color,
      });
    }
  });

  // Priority 2: Courses user hasn't started
  courses.forEach(course => {
    const completedKey = `course_completed_${course.id}`;
    if (!localStorage.getItem(completedKey) && !recommendations.some(r => r.courseId === course.id)) {
      recommendations.push({
        courseId: course.id,
        title: course.title,
        reason: 'Start a new course to expand your knowledge',
        priority: 'medium',
        icon: course.icon,
        color: course.color,
      });
    }
  });

  return recommendations.slice(0, limit);
}

// Get due reviews from spaced repetition
export function getDueReviews(): string[] {
  const reviewQueue = JSON.parse(localStorage.getItem('reviewQueue') || '[]');
  const now = new Date().toISOString();

  return reviewQueue
    .filter((item: any) => item.nextReviewDate <= now)
    .map((item: any) => item.scenarioId);
}

// Get streak warning if at risk
export function getStreakWarning(): { days: number; message: string } | null {
  const lastActive = localStorage.getItem('lastActiveDate');
  if (!lastActive) return null;

  const lastDate = new Date(lastActive);
  const today = new Date();
  const diffDays = Math.floor((today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24));

  const currentStreak = parseInt(localStorage.getItem('currentStreak') || '0', 10);

  if (diffDays === 1 && currentStreak > 0) {
    return {
      days: currentStreak,
      message: `Your ${currentStreak}-day streak will expire tomorrow! Complete a drill to save it.`,
    };
  }

  return null;
}
