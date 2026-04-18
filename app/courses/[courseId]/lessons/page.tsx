'use client';

import { useState } from 'react';
import { useParams } from 'next/navigation';
import { useProgress } from '@/context/ProgressContext';
import { getCourse } from '@/lib/courses';
import { getCourseLessons } from '@/lib/courses/course-lessons';
import { ChevronLeft, ChevronRight, CheckCircle, BookOpen, Award } from 'lucide-react';
import Link from 'next/link';

export default function CourseLessonsPage() {
  const params = useParams();
  const { user } = useProgress();
  const courseId = params.courseId as string;
  const course = getCourse(courseId);
  const lessons = getCourseLessons(courseId);

  const [currentChapter, setCurrentChapter] = useState(0);
  const [completedChapters, setCompletedChapters] = useState<string[]>([]);

  if (!course) {
    return (
      <div className="px-4 py-6 max-w-4xl mx-auto">
        <div className="card p-8 text-center">
          <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">Course Not Found</h2>
          <Link href="/courses" className="btn btn-primary">Back to Library</Link>
        </div>
      </div>
    );
  }

  if (!lessons) {
    return (
      <div className="px-4 py-6 max-w-4xl mx-auto">
        <div className="card p-8 text-center">
          <BookOpen size={48} className="mx-auto mb-4 text-[var(--color-text-muted)]" />
          <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">Lessons Coming Soon</h2>
          <p className="text-[var(--color-text-secondary)] mb-4">
            Study materials for this course are being developed.
          </p>
          <Link href={`/courses/${courseId}`} className="btn btn-primary">Back to Course</Link>
        </div>
      </div>
    );
  }

  const chapters = lessons.chapters;
  const current = chapters[currentChapter];
  const isCompleted = completedChapters.includes(current.id);
  const progressPercent = Math.round((completedChapters.length / chapters.length) * 100);

  const handleNext = () => {
    if (!isCompleted) {
      setCompletedChapters(prev => [...prev, current.id]);
    }
    if (currentChapter < chapters.length - 1) {
      setCurrentChapter(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentChapter > 0) {
      setCurrentChapter(prev => prev - 1);
    }
  };

  const handleChapterSelect = (index: number) => {
    setCurrentChapter(index);
  };

  const isLastChapter = currentChapter === chapters.length - 1;
  const allChaptersComplete = completedChapters.length === chapters.length;

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <Link
          href={`/courses/${courseId}`}
          className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
        >
          <ChevronLeft size={20} />
          <span>Back to {course.title}</span>
        </Link>
        <span className="badge bg-[var(--color-accent)] text-[var(--color-secondary)]">
          {course.title}
        </span>
      </div>

      {/* Course Title */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
          {course.icon} {lessons.title}
        </h1>
        <p className="text-[var(--color-text-secondary)] mt-1">{lessons.description}</p>
      </div>

      {/* Progress Bar */}
      <div className="card p-4">
        <div className="flex justify-between text-sm mb-2">
          <span className="text-[var(--color-text-secondary)]">Reading Progress</span>
          <span className="text-[var(--color-accent)] font-medium">
            {completedChapters.length}/{chapters.length} chapters ({progressPercent}%)
          </span>
        </div>
        <div className="h-2 bg-[var(--color-surface-elevated)] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%`, backgroundColor: course.color }}
          />
        </div>
      </div>

      <div className="flex gap-6">
        {/* Chapter Navigation Sidebar */}
        <div className="hidden md:block w-64 flex-shrink-0">
          <div className="card p-4">
            <h3 className="font-semibold text-[var(--color-text-primary)] mb-3">Chapters</h3>
            <div className="space-y-2">
              {chapters.map((chapter, index) => {
                const chapterDone = completedChapters.includes(chapter.id);
                const isActive = index === currentChapter;
                return (
                  <button
                    key={chapter.id}
                    onClick={() => handleChapterSelect(index)}
                    className={`w-full text-left p-3 rounded-lg transition-all ${
                      isActive
                        ? 'bg-[var(--color-accent)] text-[var(--color-secondary)]'
                        : chapterDone
                        ? 'bg-[var(--color-surface-elevated)] text-[var(--color-success)]'
                        : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)]'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {chapterDone ? (
                        <CheckCircle size={16} />
                      ) : (
                        <span className="w-5 h-5 rounded-full border flex items-center justify-center text-xs">
                          {index + 1}
                        </span>
                      )}
                      <span className="text-sm font-medium truncate">{chapter.title}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {allChaptersComplete && (
              <div className="mt-4 p-3 bg-[var(--color-success)]/10 rounded-lg text-center">
                <Award size={24} className="mx-auto text-[var(--color-success)] mb-2" />
                <p className="text-sm font-medium text-[var(--color-success)]">Course Complete!</p>
              </div>
            )}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 space-y-6">
          {/* Chapter Header */}
          <div className="card p-5">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-[var(--color-text-muted)]">
                Chapter {currentChapter + 1} of {chapters.length}
              </span>
              {isCompleted && (
                <span className="badge bg-[var(--color-success)] text-white flex items-center gap-1">
                  <CheckCircle size={14} /> Completed
                </span>
              )}
            </div>
            <h2 className="text-xl font-bold text-[var(--color-text-primary)]">{current.title}</h2>
          </div>

          {/* Chapter Content */}
          <div className="card p-6">
            <div className="prose prose-invert max-w-none">
              {current.content.split('\n\n').map((paragraph, index) => {
                if (paragraph.startsWith('•') || paragraph.startsWith('-')) {
                  return (
                    <ul key={index} className="space-y-2 mb-4">
                      {paragraph.split('\n').map((item, i) => (
                        <li key={i} className="flex items-start gap-2 text-[var(--color-text-secondary)]">
                          <span className="text-[var(--color-accent)] mt-1">•</span>
                          <span>{item.replace(/^[•\-]\s*/, '')}</span>
                        </li>
                      ))}
                    </ul>
                  );
                }
                if (paragraph.match(/^\d+\./) || paragraph.match(/^\d+\s/)) {
                  return (
                    <ol key={index} className="space-y-2 mb-4 list-decimal list-inside">
                      {paragraph.split('\n').map((item, i) => (
                        <li key={i} className="text-[var(--color-text-secondary)]">{item.replace(/^\d+\.\s*/, '')}</li>
                      ))}
                    </ol>
                  );
                }
                if (paragraph.match(/^[A-Z][A-Z\s]+:/)) {
                  const [header, ...rest] = paragraph.split('\n');
                  return (
                    <div key={index} className="mb-4">
                      <h4 className="font-bold text-[var(--color-text-primary)] mb-2">{header.replace(':', '')}</h4>
                      <p className="text-[var(--color-text-secondary)] leading-relaxed">{rest.join(' ')}</p>
                    </div>
                  );
                }
                return (
                  <p key={index} className="text-[var(--color-text-secondary)] leading-relaxed mb-4">
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center">
            <button
              onClick={handlePrevious}
              disabled={currentChapter === 0}
              className="btn btn-secondary flex items-center gap-2"
            >
              <ChevronLeft size={18} />
              Previous
            </button>

            <span className="text-sm text-[var(--color-text-muted)]">
              {currentChapter + 1} / {chapters.length}
            </span>

            {!isLastChapter ? (
              <button onClick={handleNext} className="btn btn-accent flex items-center gap-2">
                Next Chapter
                <ChevronRight size={18} />
              </button>
            ) : allChaptersComplete ? (
              <Link href={`/courses/${courseId}/scenarios`} className="btn btn-accent flex items-center gap-2">
                Start Scenarios
                <ChevronRight size={18} />
              </Link>
            ) : (
              <button onClick={handleNext} className="btn btn-accent flex items-center gap-2">
                Mark Complete
                <CheckCircle size={18} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Chapter Selector */}
      <div className="md:hidden">
        <div className="card p-4">
          <h3 className="font-semibold text-[var(--color-text-primary)] mb-3">Chapters</h3>
          <div className="flex flex-wrap gap-2">
            {chapters.map((chapter, index) => {
              const chapterDone = completedChapters.includes(chapter.id);
              const isActive = index === currentChapter;
              return (
                <button
                  key={chapter.id}
                  onClick={() => handleChapterSelect(index)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-[var(--color-accent)] text-[var(--color-secondary)]'
                      : chapterDone
                      ? 'bg-[var(--color-success)]/20 text-[var(--color-success)]'
                      : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)]'
                  }`}
                >
                  {chapterDone ? <CheckCircle size={14} className="inline mr-1" /> : null}
                  {index + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}