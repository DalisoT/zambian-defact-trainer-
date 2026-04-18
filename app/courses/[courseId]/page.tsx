'use client';

import { useParams, useRouter } from 'next/navigation';
import { useProgress } from '@/context/ProgressContext';
import { getCourse } from '@/lib/courses';
import { ChevronLeft, ChevronRight, BookOpen, Zap, Trophy, CheckCircle, Clock, Target, GraduationCap } from 'lucide-react';
import Link from 'next/link';

export default function CourseDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user } = useProgress();

  const courseId = params.courseId as string;
  const course = getCourse(courseId);

  if (!course) {
    return (
      <div className="px-4 py-6 max-w-4xl mx-auto">
        <div className="card p-8 text-center">
          <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">Course Not Found</h2>
          <p className="text-[var(--color-text-secondary)] mb-4">
            The course you're looking for doesn't exist.
          </p>
          <Link href="/courses" className="btn btn-primary">
            Back to Library
          </Link>
        </div>
      </div>
    );
  }

  const getProgress = () => {
    if (!user) return { completed: 0, total: 0, percentage: 0 };
    const completed = user.completedScenarios.filter(id =>
      course.scenarios.some(s => s.id === id)
    ).length;
    const total = course.scenarios.length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { completed, total, percentage };
  };

  const progress = getProgress();

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* Back Button */}
      <Link
        href="/courses"
        className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
      >
        <ChevronLeft size={20} />
        <span>Back to Library</span>
      </Link>

      {/* Course Header */}
      <div
        className="card p-6"
        style={{ borderTop: `4px solid ${course.color}` }}
      >
        <div className="flex items-start gap-4">
          <div
            className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl"
            style={{ backgroundColor: `${course.color}20` }}
          >
            {course.icon}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
              {course.title}
            </h1>
            <p className="text-[var(--color-text-secondary)] mt-2">
              {course.description}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-6">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-[var(--color-text-secondary)]">Course Progress</span>
            <span className="text-[var(--color-accent)] font-medium">
              {progress.completed}/{progress.total} completed ({progress.percentage}%)
            </span>
          </div>
          <div className="h-3 bg-[var(--color-surface-elevated)] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${progress.percentage}%`,
                backgroundColor: course.color,
              }}
            />
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          <div className="text-center p-3 bg-[var(--color-surface-elevated)] rounded-lg">
            <Target size={20} className="mx-auto text-[var(--color-accent)] mb-1" />
            <p className="text-xl font-bold text-[var(--color-text-primary)]">{course.scenarios.length}</p>
            <p className="text-xs text-[var(--color-text-muted)]">Scenarios</p>
          </div>
          <div className="text-center p-3 bg-[var(--color-surface-elevated)] rounded-lg">
            <Zap size={20} className="mx-auto text-[var(--color-warning)] mb-1" />
            <p className="text-xl font-bold text-[var(--color-text-primary)]">
              {Math.round(course.scenarios.reduce((sum, s) => sum + s.xp_multiplier * 50, 0))}
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">Total XP</p>
          </div>
          <div className="text-center p-3 bg-[var(--color-surface-elevated)] rounded-lg">
            <Trophy size={20} className="mx-auto text-[var(--color-success)] mb-1" />
            <p className="text-xl font-bold text-[var(--color-text-primary)]">
              {course.drillQuestions.length}
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">Drill Questions</p>
          </div>
        </div>
      </div>

      {/* Learning Paths */}
      <div className="card p-5">
        <h2 className="font-semibold text-[var(--color-text-primary)] mb-4">Learning Paths</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link
            href={`/courses/${courseId}/lessons`}
            className="p-4 border border-[var(--color-surface-elevated)] rounded-lg hover:border-[var(--color-accent)] transition-colors group"
          >
            <div className="flex items-center gap-3">
              <GraduationCap
                size={24}
                className="text-[var(--color-success)] group-hover:text-[var(--color-accent)]"
              />
              <div className="flex-1">
                <h3 className="font-medium text-[var(--color-text-primary)]">Study Lessons</h3>
                <p className="text-sm text-[var(--color-text-muted)]">
                  Read course material before practicing
                </p>
              </div>
              <ChevronRight
                size={18}
                className="text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)]"
              />
            </div>
          </Link>

          <Link
            href={`/courses/${courseId}/scenarios`}
            className="p-4 border border-[var(--color-surface-elevated)] rounded-lg hover:border-[var(--color-accent)] transition-colors group"
          >
            <div className="flex items-center gap-3">
              <BookOpen
                size={24}
                className="text-[var(--color-primary)] group-hover:text-[var(--color-accent)]"
              />
              <div className="flex-1">
                <h3 className="font-medium text-[var(--color-text-primary)]">Scenarios</h3>
                <p className="text-sm text-[var(--color-text-muted)]">
                  Practice decision-making in realistic situations
                </p>
              </div>
              <ChevronRight
                size={18}
                className="text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)]"
              />
            </div>
          </Link>

          <Link
            href={`/courses/${courseId}/drill`}
            className="p-4 border border-[var(--color-surface-elevated)] rounded-lg hover:border-[var(--color-accent)] transition-colors group"
          >
            <div className="flex items-center gap-3">
              <Zap
                size={24}
                className="text-[var(--color-warning)] group-hover:text-[var(--color-accent)]"
              />
              <div className="flex-1">
                <h3 className="font-medium text-[var(--color-text-primary)]">Drill Mode</h3>
                <p className="text-sm text-[var(--color-text-muted)]">
                  Test your knowledge with recall questions
                </p>
              </div>
              <ChevronRight
                size={18}
                className="text-[var(--color-text-muted)] group-hover:text-[var(--color-accent)]"
              />
            </div>
          </Link>
        </div>
      </div>

      {/* Categories in this course */}
      <div className="card p-5">
        <h2 className="font-semibold text-[var(--color-text-primary)] mb-4">Topics Covered</h2>
        <div className="flex flex-wrap gap-2">
          {[...new Set(course.scenarios.map(s => s.category))].map((category) => {
            const categoryScenarios = course.scenarios.filter(s => s.category === category);
            const completedInCategory = categoryScenarios.filter(s =>
              user?.completedScenarios.includes(s.id)
            ).length;

            return (
              <div
                key={category}
                className="px-3 py-2 bg-[var(--color-surface-elevated)] rounded-lg text-sm"
              >
                <span className="text-[var(--color-text-primary)]">{category}</span>
                <span className="text-[var(--color-text-muted)] ml-2">
                  ({completedInCategory}/{categoryScenarios.length})
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Continue Button */}
      {progress.completed < progress.total && progress.total > 0 && (
        <Link
          href={`/courses/${courseId}/scenarios`}
          className="btn btn-accent w-full py-4 text-lg"
        >
          {progress.completed > 0 ? 'Continue Learning' : 'Start Learning'}
        </Link>
      )}

      {progress.completed === progress.total && progress.total > 0 && (
        <div className="card p-6 text-center border-[var(--color-success)]">
          <CheckCircle size={48} className="mx-auto text-[var(--color-success)] mb-4" />
          <h3 className="text-xl font-bold text-[var(--color-text-primary)]">Course Completed!</h3>
          <p className="text-[var(--color-text-secondary)] mt-2">
            You've mastered all {progress.total} scenarios in this course.
          </p>
          <div className="mt-4 flex gap-3 justify-center">
            <Link href={`/courses/${courseId}/drill`} className="btn btn-secondary">
              Practice Drills
            </Link>
            <Link href="/courses" className="btn btn-accent">
              Browse Other Courses
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}