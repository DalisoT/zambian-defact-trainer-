'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { COURSES, getCourse } from '@/lib/courses';
import { scenarios, getCategories } from '@/lib/scenarios';
import { drillQuestions, getDrillCategories } from '@/lib/drillQuestions';
import {
  Search as SearchIcon,
  X,
  BookOpen,
  Zap,
  Scale,
  ChevronRight,
  Filter,
  CheckCircle,
  Brain,
  Loader2,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';

type SearchResultType = 'scenario' | 'drill' | 'legal';

interface SearchResult {
  id: string;
  type: SearchResultType;
  title: string;
  subtitle: string;
  category: string;
  courseId?: string;
  difficulty?: string;
  url: string;
}

export default function SearchPage() {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [searchType, setSearchType] = useState<'all' | 'scenarios' | 'drill' | 'legal'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('All');
  const [aiMode, setAiMode] = useState(false);
  const [aiQuery, setAiQuery] = useState('');
  const [aiResults, setAiResults] = useState<any>(null);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  // Build searchable index
  const searchResults = useMemo<SearchResult[]>(() => {
    const results: SearchResult[] = [];

    // Add scenarios
    if (searchType === 'all' || searchType === 'scenarios' || searchType === 'legal') {
      COURSES.forEach(course => {
        course.scenarios.forEach(scenario => {
          // Find which course this scenario belongs to
          const scenarioCourseId = scenario.courseId || 'defence-act';

          results.push({
            id: scenario.id,
            type: 'scenario',
            title: scenario.title,
            subtitle: scenario.situation.substring(0, 80) + '...',
            category: scenario.category,
            courseId: scenarioCourseId,
            difficulty: scenario.difficulty,
            url: `/courses/${scenarioCourseId}/scenarios/${scenario.id}`,
          });
        });
      });
    }

    // Add drill questions
    if (searchType === 'all' || searchType === 'drill') {
      COURSES.forEach(course => {
        course.drillQuestions.forEach((q, idx) => {
          results.push({
            id: `drill-${course.id}-${idx}`,
            type: 'drill',
            title: q.question,
            subtitle: q.options[q.correctIndex],
            category: q.category,
            courseId: course.id,
            url: `/courses/${course.id}/drill`,
          });
        });
      });
    }

    // Add legal references (from scenarios' legal text)
    if (searchType === 'all' || searchType === 'legal') {
      COURSES.forEach(course => {
        const seenRefs = new Set<string>();
        course.scenarios.forEach(scenario => {
          if (scenario.law_reference && !seenRefs.has(scenario.law_reference)) {
            seenRefs.add(scenario.law_reference);
            results.push({
              id: `legal-${scenario.id}`,
              type: 'legal',
              title: scenario.law_reference,
              subtitle: scenario.legal_text.substring(0, 80) + '...',
              category: scenario.category,
              courseId: course.id,
              url: `/courses/${course.id}/scenarios/${scenario.id}`,
            });
          }
        });
      });
    }

    return results;
  }, [searchType]);

  // Filter results based on query and filters
  const filteredResults = useMemo(() => {
    let results = searchResults;

    // Filter by search type
    if (searchType !== 'all') {
      const typeMap: Record<string, SearchResultType> = {
        scenarios: 'scenario',
        drill: 'drill',
        legal: 'legal',
      };
      results = results.filter(r => r.type === typeMap[searchType]);
    }

    // Filter by category
    if (selectedCategory !== 'All') {
      results = results.filter(r =>
        r.category.toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // Filter by difficulty
    if (difficultyFilter !== 'All') {
      results = results.filter(r =>
        r.difficulty?.toLowerCase() === difficultyFilter.toLowerCase()
      );
    }

    // Filter by query
    if (query.trim()) {
      const q = query.toLowerCase();
      results = results.filter(r =>
        r.title.toLowerCase().includes(q) ||
        r.subtitle.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    }

    return results;
  }, [searchResults, searchType, selectedCategory, difficultyFilter, query]);

  // Get unique categories
  const allCategories = useMemo(() => {
    const cats = new Set<string>();
    searchResults.forEach(r => cats.add(r.category));
    return ['All', ...Array.from(cats).sort()];
  }, [searchResults]);

  const getResultIcon = (type: SearchResultType) => {
    switch (type) {
      case 'scenario':
        return <BookOpen size={18} className="text-[var(--color-primary)]" />;
      case 'drill':
        return <Zap size={18} className="text-[var(--color-warning)]" />;
      case 'legal':
        return <Scale size={18} className="text-[var(--color-accent)]" />;
    }
  };

  const getTypeBadge = (type: SearchResultType) => {
    switch (type) {
      case 'scenario':
        return 'bg-[var(--color-primary)]/20 text-[var(--color-primary)]';
      case 'drill':
        return 'bg-[var(--color-warning)]/20 text-[var(--color-warning)]';
      case 'legal':
        return 'bg-[var(--color-accent)]/20 text-[var(--color-accent)]';
    }
  };

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">Search</h1>
        <button
          onClick={() => router.back()}
          className="text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
        >
          <X size={24} />
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <SearchIcon size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]" />
        <input
          type="text"
          placeholder="Search scenarios, questions, legal references..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
          className="w-full pl-12 pr-4 py-4 bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-xl text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] text-lg"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)]"
          >
            <X size={18} />
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="space-y-3">
        {/* Type Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <Filter size={16} className="text-[var(--color-text-muted)] flex-shrink-0" />
          {(['all', 'scenarios', 'drill', 'legal'] as const).map(type => (
            <button
              key={type}
              onClick={() => setSearchType(type)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                searchType === type
                  ? 'bg-[var(--color-accent)] text-[var(--color-secondary)]'
                  : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)]'
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        {/* Category Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {allCategories.slice(0, 8).map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-[var(--color-surface-elevated)] text-[var(--color-text-primary)] border border-[var(--color-accent)]'
                  : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Difficulty Filter (for scenarios) */}
        {searchType === 'all' || searchType === 'scenarios' ? (
          <div className="flex items-center gap-2">
            {['All', 'easy', 'medium', 'hard'].map(diff => (
              <button
                key={diff}
                onClick={() => setDifficultyFilter(diff)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  difficultyFilter === diff
                    ? diff === 'easy' ? 'bg-[var(--color-success)]/20 text-[var(--color-success)]'
                    : diff === 'medium' ? 'bg-[var(--color-warning)]/20 text-[var(--color-warning)]'
                    : diff === 'hard' ? 'bg-[var(--color-error)]/20 text-[var(--color-error)]'
                    : 'bg-[var(--color-surface-elevated)] text-[var(--color-text-primary)]'
                    : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)]'
                }`}
              >
                {diff.charAt(0).toUpperCase() + diff.slice(1)}
              </button>
            ))}
          </div>
        ) : null}
      </div>

      {/* Results Count */}
      <div className="text-sm text-[var(--color-text-secondary)]">
        {filteredResults.length} result{filteredResults.length !== 1 ? 's' : ''} found
      </div>

      {/* AI Search Toggle */}
      <div className="card p-4 bg-gradient-to-r from-[var(--color-primary)]/10 to-[var(--color-accent)]/10 border border-[var(--color-primary)]/20">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles size={20} className="text-[var(--color-primary)]" />
            <span className="font-semibold text-[var(--color-text-primary)]">AI-Powered Search</span>
          </div>
          <button
            onClick={() => setAiMode(!aiMode)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              aiMode
                ? 'bg-[var(--color-primary)] text-white'
                : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)]'
            }`}
          >
            {aiMode ? 'Standard Search' : 'Try AI Search'}
          </button>
        </div>

        {aiMode && (
          <form
            onSubmit={async (e) => {
              e.preventDefault();
              if (!aiQuery.trim()) return;

              setAiLoading(true);
              setAiError(null);
              setAiResults(null);

              try {
                const res = await fetch('/api/search', {
                  method: 'POST',
                  headers: { 'Content-Type': 'application/json' },
                  body: JSON.stringify({ query: aiQuery }),
                });

                if (!res.ok) throw new Error('Search failed');
                const data = await res.json();
                setAiResults(data);
              } catch (err) {
                setAiError(err instanceof Error ? err.message : 'Search failed');
              } finally {
                setAiLoading(false);
              }
            }}
            className="space-y-3"
          >
            <input
              type="text"
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              placeholder="Ask anything about military law, customs, tactics..."
              className="w-full px-4 py-3 bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-lg text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]"
            />
            <button
              type="submit"
              disabled={!aiQuery.trim() || aiLoading}
              className="w-full btn btn-primary flex items-center justify-center gap-2"
            >
              {aiLoading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Brain size={16} />
                  Ask AI
                </>
              )}
            </button>
          </form>
        )}

        {aiError && (
          <div className="mt-3 p-3 rounded-lg bg-[var(--color-error)]/20 text-[var(--color-error)] text-sm">
            {aiError}
          </div>
        )}

        {aiResults && aiResults.answer && (
          <div className="mt-3 p-4 rounded-lg bg-[var(--color-surface)]">
            <div className="flex items-center gap-2 mb-2">
              <Brain size={16} className="text-[var(--color-primary)]" />
              <span className="text-xs text-[var(--color-text-muted)]">
                Powered by Groq AI
              </span>
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] whitespace-pre-wrap">
              {aiResults.answer.split('ANSWER:')[1]?.split('RELEVANT_SECTIONS:')[0]?.trim() || aiResults.answer}
            </p>
          </div>
        )}
      </div>

      {/* Results List */}
      <div className="space-y-2">
        {filteredResults.slice(0, 50).map(result => (
          <Link
            key={result.id}
            href={result.url}
            className="card p-4 block hover:border-[var(--color-accent)] transition-colors"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[var(--color-surface-elevated)] flex items-center justify-center flex-shrink-0">
                {getResultIcon(result.type)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`badge text-xs ${getTypeBadge(result.type)}`}>
                    {result.type}
                  </span>
                  <span className="text-xs text-[var(--color-text-muted)]">
                    {result.category}
                  </span>
                </div>
                <p className="font-medium text-[var(--color-text-primary)] line-clamp-1">
                  {result.title}
                </p>
                <p className="text-sm text-[var(--color-text-secondary)] line-clamp-1 mt-0.5">
                  {result.subtitle}
                </p>
              </div>
              <ChevronRight size={18} className="text-[var(--color-text-muted)] flex-shrink-0" />
            </div>
          </Link>
        ))}

        {filteredResults.length === 0 && (
          <div className="card p-8 text-center">
            <SearchIcon size={48} className="mx-auto mb-4 text-[var(--color-text-muted)]" />
            <p className="text-[var(--color-text-secondary)]">
              No results found for "{query}"
            </p>
            <p className="text-sm text-[var(--color-text-muted)] mt-2">
              Try different keywords or adjust your filters
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
