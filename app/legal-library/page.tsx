'use client';

import { useState } from 'react';
import { scenarios, getCategories } from '@/lib/scenarios';
import { BookOpen, Search, Copy, Check, ChevronDown, ChevronUp, Scale } from 'lucide-react';

interface LegalEntry {
  category: string;
  law_reference: string;
  legal_text: string;
  scenarios: string[];
}

export default function LegalLibraryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [expandedEntries, setExpandedEntries] = useState<Set<string>>(new Set());
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Build legal entries from scenarios
  const legalEntries: LegalEntry[] = getCategories().map(category => {
    const categoryScenarios = scenarios.filter(s => s.category === category);
    const uniqueRefs = new Map<string, string[]>();

    categoryScenarios.forEach(scenario => {
      const ref = scenario.law_reference;
      if (!uniqueRefs.has(ref)) {
        uniqueRefs.set(ref, []);
      }
      uniqueRefs.get(ref)!.push(scenario.title);
    });

    return Array.from(uniqueRefs.entries()).map(([law_reference, scenarioTitles]) => ({
      category,
      law_reference,
      legal_text: categoryScenarios.find(s => s.law_reference === law_reference)?.legal_text || '',
      scenarios: scenarioTitles,
    }));
  }).flat();

  const filteredEntries = legalEntries.filter(entry => {
    const matchesSearch = searchQuery === '' ||
      entry.law_reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.legal_text.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = !selectedCategory || entry.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedEntries);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedEntries(newExpanded);
  };

  const copyToClipboard = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard not available
    }
  };

  const categories = getCategories();

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
        <BookOpen size={24} className="text-[var(--color-primary)]" />
        Legal Library
      </h1>

      {/* Search */}
      <div className="relative">
        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
        />
        <input
          type="text"
          placeholder="Search by section, topic, or keyword..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-lg py-3 pl-11 pr-4 text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-accent)]"
        />
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSelectedCategory(null)}
          className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
            !selectedCategory
              ? 'bg-[var(--color-accent)] text-[var(--color-secondary)]'
              : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)]'
          }`}
        >
          All
        </button>
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
              selectedCategory === category
                ? 'bg-[var(--color-accent)] text-[var(--color-secondary)]'
                : 'bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-hover)]'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Results Count */}
      <p className="text-sm text-[var(--color-text-secondary)]">
        {filteredEntries.length} legal reference{filteredEntries.length !== 1 ? 's' : ''} found
      </p>

      {/* Legal Entries */}
      <div className="space-y-4">
        {filteredEntries.length === 0 ? (
          <div className="card p-8 text-center">
            <Scale size={48} className="mx-auto mb-4 text-[var(--color-text-muted)]" />
            <p className="text-[var(--color-text-secondary)]">
              No legal references match your search.
            </p>
          </div>
        ) : (
          filteredEntries.map((entry, index) => {
            const entryId = `${entry.category}-${index}`;
            const isExpanded = expandedEntries.has(entryId);

            return (
              <div
                key={entryId}
                className="card overflow-hidden animate-fade-in-up"
              >
                <button
                  onClick={() => toggleExpanded(entryId)}
                  className="w-full p-4 text-left flex items-start justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="px-2 py-0.5 rounded bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)] text-xs">
                        {entry.category}
                      </span>
                    </div>
                    <h3 className="font-mono font-semibold text-[var(--color-accent)]">
                      {entry.law_reference}
                    </h3>
                    <p className="text-sm text-[var(--color-text-muted)] mt-1">
                      Used in {entry.scenarios.length} scenario{entry.scenarios.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        copyToClipboard(entry.legal_text, entryId);
                      }}
                      className="p-2 rounded-lg text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-surface-hover)] transition-colors"
                    >
                      {copiedId === entryId ? (
                        <Check size={18} className="text-[var(--color-success)]" />
                      ) : (
                        <Copy size={18} />
                      )}
                    </button>
                    {isExpanded ? (
                      <ChevronUp size={20} className="text-[var(--color-text-muted)]" />
                    ) : (
                      <ChevronDown size={20} className="text-[var(--color-text-muted)]" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 border-t border-[rgba(139,148,158,0.1)] pt-4 animate-fade-in">
                    <div className="legal-box mb-4">
                      <p className="text-[var(--color-text-primary)] text-sm leading-relaxed">
                        {entry.legal_text}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-[var(--color-text-secondary)] mb-2">
                        Related Scenarios
                      </h4>
                      <ul className="space-y-1">
                        {entry.scenarios.map((scenario, i) => (
                          <li
                            key={i}
                            className="text-sm text-[var(--color-text-primary)] flex items-center gap-2"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                            {scenario}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
