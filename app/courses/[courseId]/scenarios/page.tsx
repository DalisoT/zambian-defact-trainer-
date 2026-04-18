'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useProgress } from '@/context/ProgressContext';
import { getCourse } from '@/lib/courses';
import ScenarioCard from '@/components/ScenarioCard';
import { ChevronLeft, Filter, Search } from 'lucide-react';
import Link from 'next/link';

export default function CourseScenariosPage() {
  const params = useParams();
  const router = useRouter();
  const { user, isOnCooldown } = useProgress();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');

  const courseId = params.courseId as string;
  const course = getCourse(courseId);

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

  const categories = ['All', ...new Set(course.scenarios.map(s => s.category))];

  const filteredScenarios = course.scenarios.filter((scenario) => {
    const categoryMatch = selectedCategory === 'All' || scenario.category === selectedCategory;
    const difficultyMatch = selectedDifficulty === 'all' || scenario.difficulty === selectedDifficulty;
    return categoryMatch && difficultyMatch;
  });

  const completedCount = user?.completedScenarios.filter(id =>
    course.scenarios.some(s => s.id === id)
  ).length || 0;

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <Link
            href={`/courses/${courseId}`}
            className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors mb-2"
          >
            <ChevronLeft size={18} />
            <span>Back to {course.title}</span>
          </Link>
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
            {course.icon} {course.title} - Scenarios
          </h1>
          <p className="text-sm text-[var(--color-text-secondary)] mt-1">
            {completedCount}/{course.scenarios.length} completed
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="space-y-3">
        {/* Category Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <Filter size={16} className="text-[var(--color-text-secondary)] flex-shrink-0" />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-[var(--color-accent)] text-[var(--color-secondary)]'
                  : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Difficulty Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-[var(--color-text-muted)]">Difficulty:</span>
          <button
            onClick={() => setSelectedDifficulty('all')}
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              selectedDifficulty === 'all'
                ? 'bg-[var(--color-surface-elevated)] text-[var(--color-text-primary)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:bg-[var(--color-surface-hover)]'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setSelectedDifficulty('easy')}
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              selectedDifficulty === 'easy'
                ? 'bg-[var(--color-success)] text-white'
                : 'bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:bg-[var(--color-surface-hover)]'
            }`}
          >
            Easy
          </button>
          <button
            onClick={() => setSelectedDifficulty('medium')}
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              selectedDifficulty === 'medium'
                ? 'bg-[var(--color-warning)] text-[var(--color-secondary)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:bg-[var(--color-surface-hover)]'
            }`}
          >
            Medium
          </button>
          <button
            onClick={() => setSelectedDifficulty('hard')}
            className={`px-3 py-1 rounded-full text-xs font-medium ${
              selectedDifficulty === 'hard'
                ? 'bg-[var(--color-error)] text-white'
                : 'bg-[var(--color-surface)] text-[var(--color-text-muted)] hover:bg-[var(--color-surface-hover)]'
            }`}
          >
            Hard
          </button>
        </div>
      </div>

      {/* Scenario List */}
      <div className="space-y-3 stagger-children">
        {filteredScenarios.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-[var(--color-text-secondary)]">No scenarios match your filters.</p>
          </div>
        ) : (
          filteredScenarios.map((scenario) => (
            <div key={scenario.id} className="animate-fade-in-up">
              <ScenarioCard
                id={scenario.id}
                title={scenario.title}
                role={scenario.role}
                difficulty={scenario.difficulty}
                category={scenario.category}
                isCompleted={user?.completedScenarios.includes(scenario.id)}
                isLocked={
                  scenario.role !== 'both' &&
                  user?.trainingRole !== scenario.role
                }
                cooldownUntil={user?.failureCooldownUntil?.[scenario.id]}
                courseId={courseId}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}