'use client';

import { useState } from 'react';
import { useProgress } from '@/context/ProgressContext';
import { scenarios, getCategories } from '@/lib/scenarios';
import ScenarioCard from '@/components/ScenarioCard';
import { Filter, Search } from 'lucide-react';

const categories = ['All', ...getCategories()];

export default function ScenariosPage() {
  const { user, isOnCooldown } = useProgress();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedRole, setSelectedRole] = useState<'all' | 'officer' | 'soldier'>('all');

  const filteredScenarios = scenarios.filter((scenario) => {
    const roleMatch =
      selectedRole === 'all' ||
      scenario.role === selectedRole ||
      scenario.role === 'both';

    const categoryMatch =
      selectedCategory === 'All' || scenario.category === selectedCategory;

    return roleMatch && categoryMatch;
  });

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          Scenarios
        </h1>
        <span className="text-sm text-[var(--color-text-secondary)]">
          {filteredScenarios.length} available
        </span>
      </div>

      {/* Filters */}
      <div className="space-y-3">
        {/* Role Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <Filter size={16} className="text-[var(--color-text-secondary)] flex-shrink-0" />
          <button
            onClick={() => setSelectedRole('all')}
            className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              selectedRole === 'all'
                ? 'bg-[var(--color-accent)] text-[var(--color-secondary)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)]'
            }`}
          >
            All Ranks
          </button>
          <button
            onClick={() => setSelectedRole('officer')}
            className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              selectedRole === 'officer'
                ? 'bg-[var(--color-secondary)] text-[var(--color-accent)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)]'
            }`}
          >
            Officer Only
          </button>
          <button
            onClick={() => setSelectedRole('soldier')}
            className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              selectedRole === 'soldier'
                ? 'bg-[var(--color-primary)] text-white'
                : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)]'
            }`}
          >
            Soldier Only
          </button>
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2 overflow-x-auto">
          <Search size={16} className="text-[var(--color-text-secondary)] flex-shrink-0" />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-[var(--color-surface-elevated)] text-[var(--color-text-primary)] border border-[var(--color-accent)]'
                  : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Scenario List */}
      <div className="space-y-3 stagger-children">
        {filteredScenarios.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-[var(--color-text-secondary)]">
              No scenarios match your filters.
            </p>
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
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}
