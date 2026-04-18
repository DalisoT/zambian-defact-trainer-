'use client';

import { useProgress } from '@/context/ProgressContext';
import { COURSES, getCourse } from '@/lib/courses';
import { BookOpen, ChevronRight, CheckCircle, Clock, Target } from 'lucide-react';
import Link from 'next/link';

export default function CoursesPage() {
  const { user } = useProgress();

  const getCourseProgress = (courseId: string) => {
    if (!user) return { completed: 0, total: 0, percentage: 0 };
    const course = getCourse(courseId);
    if (!course) return { completed: 0, total: 0, percentage: 0 };

    const completed = user.completedScenarios.filter(id =>
      course.scenarios.some(s => s.id === id)
    ).length;
    const total = course.scenarios.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    return { completed, total, percentage };
  };

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
        <BookOpen size={24} className="text-[var(--color-accent)]" />
        Course Library
      </h1>

      <p className="text-[var(--color-text-secondary)]">
        Choose a course to start learning. Complete scenarios and drills to earn XP and unlock achievements.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {COURSES.map((course) => {
          const progress = getCourseProgress(course.id);
          const isStarted = progress.completed > 0;
          const isComplete = progress.completed === progress.total && progress.total > 0;

          return (
            <Link
              key={course.id}
              href={`/courses/${course.id}`}
              className="card p-5 hover:border-[var(--color-accent)] transition-all group"
              style={{ borderLeftColor: course.color, borderLeftWidth: '4px' }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl"
                  style={{ backgroundColor: `${course.color}20` }}
                >
                  {course.icon}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)]">
                    {course.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-1 line-clamp-2">
                    {course.description}
                  </p>

                  <div className="mt-3 flex items-center gap-4 text-xs text-[var(--color-text-muted)]">
                    <span className="flex items-center gap-1">
                      <Target size={14} />
                      {progress.total} scenarios
                    </span>
                    {isStarted && (
                      <span className="flex items-center gap-1">
                        <CheckCircle size={14} className="text-[var(--color-success)]" />
                        {progress.completed} done
                      </span>
                    )}
                  </div>

                  {progress.total > 0 && (
                    <div className="mt-3">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-[var(--color-text-muted)]">Progress</span>
                        <span className="text-[var(--color-accent)]">{progress.percentage}%</span>
                      </div>
                      <div className="h-2 bg-[var(--color-surface-elevated)] rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${progress.percentage}%`,
                            backgroundColor: course.color,
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <ChevronRight
                  size={20}
                  className="text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)] transition-colors"
                />
              </div>

              {isComplete && (
                <div className="mt-3 flex items-center gap-2 text-xs text-[var(--color-success)]">
                  <CheckCircle size={14} />
                  Course Completed
                </div>
              )}
            </Link>
          );
        })}
      </div>

      {/* Quick Stats */}
      <div className="card p-5">
        <h2 className="font-semibold text-[var(--color-text-primary)] mb-4">Your Progress</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-[var(--color-accent)]">{user?.xpTotal || 0}</p>
            <p className="text-xs text-[var(--color-text-muted)]">Total XP</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-[var(--color-success)]">
              {user?.completedScenarios.length || 0}
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">Completed</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-[var(--color-warning)]">{user?.xpStreak || 0}</p>
            <p className="text-xs text-[var(--color-text-muted)]">Day Streak</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-[var(--color-text-primary)]">
              {COURSES.length}
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">Available Courses</p>
          </div>
        </div>
      </div>

      {/* All Courses Summary */}
      <div className="card p-5">
        <h2 className="font-semibold text-[var(--color-text-primary)] mb-3">Course Summary</h2>
        <div className="space-y-3">
          {COURSES.map((course) => {
            const progress = getCourseProgress(course.id);
            return (
              <div key={course.id} className="flex items-center gap-3">
                <span className="text-lg">{course.icon}</span>
                <div className="flex-1">
                  <p className="text-sm text-[var(--color-text-primary)]">{course.title}</p>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {progress.completed}/{progress.total} scenarios
                  </p>
                </div>
                <div
                  className="w-16 h-2 bg-[var(--color-surface-elevated)] rounded-full overflow-hidden"
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${progress.percentage}%`,
                      backgroundColor: course.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}