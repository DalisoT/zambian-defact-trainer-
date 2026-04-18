// Community Courses Library
// Manages sharing and importing of user-generated courses

import { GeneratedDrillQuestion, GeneratedLessons } from './userGeneratedContent';

export interface SharedCourse {
  id: string;
  materialId: string;
  title: string;
  description: string;
  author: string;
  sharedAt: string;
  downloads: number;
  rating: number;
  content: {
    scenarios: SharedScenario[];
    drillQuestions: SharedDrillQuestion[];
    lessons: GeneratedLessons | null;
  };
}

export interface SharedScenario {
  id: string;
  title: string;
  role: 'officer' | 'soldier' | 'both';
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  xp_multiplier: number;
  situation: string;
  choices: {
    id: string;
    text: string;
    is_correct: boolean;
    consequence: string;
    reference: string;
    explanation: string;
    order: number;
  }[];
  reference: string;
  learning_points: string[];
}

export interface SharedDrillQuestion {
  id: string;
  type?: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  reference: string;
  category: string;
}

// Get all shared courses
export function getSharedCourses(): SharedCourse[] {
  const data = localStorage.getItem('sharedCourses');
  return data ? JSON.parse(data) : [];
}

// Get shared course by ID
export function getSharedCourse(id: string): SharedCourse | null {
  const courses = getSharedCourses();
  return courses.find(c => c.id === id) || null;
}

// Share a course (export to shared library)
export function shareCourse(
  materialId: string,
  title: string,
  scenarios: SharedScenario[],
  drillQuestions: SharedDrillQuestion[],
  lessons: GeneratedLessons | null,
  authorName: string
): SharedCourse {
  const sharedCourse: SharedCourse = {
    id: `shared-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`,
    materialId,
    title,
    description: `AI-generated course: ${title}`,
    author: authorName,
    sharedAt: new Date().toISOString(),
    downloads: 0,
    rating: 0,
    content: {
      scenarios,
      drillQuestions,
      lessons,
    },
  };

  const courses = getSharedCourses();
  courses.unshift(sharedCourse); // Add to beginning
  localStorage.setItem('sharedCourses', JSON.stringify(courses));

  return sharedCourse;
}

// Import a shared course to user's library
export function importSharedCourse(sharedCourseId: string): boolean {
  const sharedCourse = getSharedCourse(sharedCourseId);
  if (!sharedCourse) return false;

  // Add to user's generated content
  const generatedContent = JSON.parse(localStorage.getItem('generatedContent') || '{}');
  generatedContent[sharedCourse.materialId] = {
    materialId: sharedCourse.materialId,
    materialTitle: sharedCourse.title,
    scenarios: sharedCourse.content.scenarios.map(s => ({
      ...s,
      courseId: `shared-${sharedCourse.id}`,
    })),
    drillQuestions: sharedCourse.content.drillQuestions,
    lessons: sharedCourse.content.lessons,
    generatedAt: new Date().toISOString(),
  };
  localStorage.setItem('generatedContent', JSON.stringify(generatedContent));

  // Update download count
  const courses = getSharedCourses();
  const course = courses.find(c => c.id === sharedCourseId);
  if (course) {
    course.downloads += 1;
    localStorage.setItem('sharedCourses', JSON.stringify(courses));
  }

  return true;
}

// Export course as JSON (for file sharing)
export function exportCourseAsJson(materialId: string): string | null {
  const generatedContent = JSON.parse(localStorage.getItem('generatedContent') || '{}');
  const content = generatedContent[materialId];

  if (!content) return null;

  const exportData = {
    version: '1.0',
    exportedAt: new Date().toISOString(),
    course: {
      title: content.materialTitle,
      scenarios: content.scenarios || [],
      drillQuestions: content.drillQuestions || [],
      lessons: content.lessons || null,
    },
  };

  return JSON.stringify(exportData, null, 2);
}

// Import course from JSON file
export function importCourseFromJson(jsonString: string): boolean {
  try {
    const data = JSON.parse(jsonString);

    if (!data.course || !data.course.title) {
      return false;
    }

    const materialId = `imported-${Date.now()}`;
    const content = {
      materialId,
      materialTitle: data.course.title,
      scenarios: data.course.scenarios || [],
      drillQuestions: data.course.drillQuestions || [],
      lessons: data.course.lessons || null,
      generatedAt: new Date().toISOString(),
    };

    const generatedContent = JSON.parse(localStorage.getItem('generatedContent') || '{}');
    generatedContent[materialId] = content;
    localStorage.setItem('generatedContent', JSON.stringify(generatedContent));

    return true;
  } catch {
    return false;
  }
}

// Get popular/shared courses (sorted by downloads)
export function getPopularCourses(limit: number = 10): SharedCourse[] {
  const courses = getSharedCourses();
  return courses
    .sort((a, b) => b.downloads - a.downloads)
    .slice(0, limit);
}

// Search shared courses
export function searchSharedCourses(query: string): SharedCourse[] {
  const courses = getSharedCourses();
  const q = query.toLowerCase();

  return courses.filter(
    c =>
      c.title.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.author.toLowerCase().includes(q)
  );
}

// Delete shared course
export function deleteSharedCourse(id: string): void {
  const courses = getSharedCourses();
  const filtered = courses.filter(c => c.id !== id);
  localStorage.setItem('sharedCourses', JSON.stringify(filtered));
}
