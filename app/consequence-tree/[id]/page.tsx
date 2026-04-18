'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getScenarioById, Scenario } from '@/lib/scenarios';
import { ChevronLeft, ArrowRight, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface TreeNode {
  id: string;
  text: string;
  isCorrect?: boolean;
  children: TreeNode[];
  consequence?: string;
}

function buildConsequenceTree(scenario: Scenario): TreeNode {
  const correctChoice = scenario.choices.find(c => c.is_correct);

  function buildNode(choiceId: string, depth: number): TreeNode {
    const choice = scenario.choices.find(c => c.id === choiceId);
    if (!choice) return { id: 'unknown', text: 'Unknown', children: [] };

    const wrongChoices = scenario.choices.filter(c => !c.is_correct && c.id !== choiceId);

    // For the correct choice, show positive path
    if (choice.is_correct) {
      return {
        id: choice.id,
        text: choice.text,
        isCorrect: true,
        consequence: choice.consequence,
        children: [],
      };
    }

    // For wrong choices, show consequence and correct path
    return {
      id: choice.id,
      text: choice.text,
      isCorrect: false,
      consequence: choice.consequence,
      children: correctChoice ? [buildNode(correctChoice.id, depth + 1)] : [],
    };
  }

  // Start with wrong choices branching to correct
  const wrongChoices = scenario.choices.filter(c => !c.is_correct);

  return {
    id: 'root',
    text: scenario.situation,
    children: wrongChoices.map(c => buildNode(c.id, 0)),
  };
}

function TreeNodeComponent({
  node,
  depth = 0,
  branchIndex = 0,
}: {
  node: TreeNode;
  depth?: number;
  branchIndex?: number;
}) {
  const [expanded, setExpanded] = useState(depth === 0);

  return (
    <div className={`${depth > 0 ? 'ml-6 pl-4 border-l-2 border-[var(--color-surface-elevated)]' : ''}`}>
      <button
        onClick={() => setExpanded(!expanded)}
        className={`w-full text-left p-3 rounded-lg mb-2 transition-all ${
          node.isCorrect === true
            ? 'bg-[var(--color-success)]/10 border border-[var(--color-success)]/30'
            : node.isCorrect === false
            ? 'bg-[var(--color-error)]/10 border border-[var(--color-error)]/30'
            : 'bg-[var(--color-surface)] border border-transparent hover:border-[var(--color-surface-elevated)]'
        }`}
      >
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 mt-0.5">
            {node.isCorrect === true ? (
              <CheckCircle size={18} className="text-[var(--color-success)]" />
            ) : node.isCorrect === false ? (
              <XCircle size={18} className="text-[var(--color-error)]" />
            ) : (
              <AlertCircle size={18} className="text-[var(--color-text-muted)]" />
            )}
          </div>
          <div className="flex-1">
            <p className="text-sm text-[var(--color-text-primary)]">{node.text}</p>
            {node.consequence && (
              <p className="text-xs text-[var(--color-text-secondary)] mt-1">
                {node.consequence}
              </p>
            )}
          </div>
          {node.children.length > 0 && (
            <ArrowRight
              size={16}
              className={`flex-shrink-0 mt-1 text-[var(--color-text-muted)] transition-transform ${expanded ? 'rotate-90' : ''}`}
            />
          )}
        </div>
      </button>

      {expanded && node.children.length > 0 && (
        <div className="space-y-2 animate-fade-in">
          <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
            <span>Leads to:</span>
          </div>
          {node.children.map((child, idx) => (
            <TreeNodeComponent
              key={child.id}
              node={child}
              depth={depth + 1}
              branchIndex={idx}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function ConsequenceTreePage() {
  const params = useParams();
  const router = useRouter();
  const scenario = getScenarioById(params.id as string);

  if (!scenario) {
    return (
      <div className="px-4 py-6 max-w-4xl mx-auto">
        <div className="card p-8 text-center">
          <AlertCircle size={48} className="mx-auto mb-4 text-[var(--color-error)]" />
          <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">
            Scenario Not Found
          </h2>
          <button onClick={() => router.back()} className="btn btn-primary">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const tree = buildConsequenceTree(scenario);

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
      >
        <ChevronLeft size={20} />
        <span>Back to Scenario</span>
      </button>

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">
          Decision Tree
        </h1>
        <p className="text-[var(--color-text-secondary)]">
          See how different decisions lead to different outcomes
        </p>
      </div>

      {/* Scenario Title */}
      <div className="card p-4 bg-[var(--color-surface-elevated)]">
        <p className="font-medium text-[var(--color-text-primary)]">{scenario.title}</p>
        <p className="text-xs text-[var(--color-text-muted)] mt-1">{scenario.category}</p>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-sm">
        <div className="flex items-center gap-2">
          <XCircle size={16} className="text-[var(--color-error)]" />
          <span className="text-[var(--color-text-secondary)]">Wrong Choice</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle size={16} className="text-[var(--color-success)]" />
          <span className="text-[var(--color-text-secondary)]">Correct Choice</span>
        </div>
        <div className="flex items-center gap-2">
          <ArrowRight size={16} className="text-[var(--color-text-muted)]" />
          <span className="text-[var(--color-text-secondary)]">Consequence/Path</span>
        </div>
      </div>

      {/* Tree */}
      <div className="space-y-3">
        <h2 className="font-semibold text-[var(--color-text-primary)]">
          Wrong Decisions Lead To:
        </h2>
        {tree.children.map((child) => (
          <TreeNodeComponent key={child.id} node={child} />
        ))}
      </div>

      {/* Key Takeaway */}
      <div className="card p-5 bg-[var(--color-accent)]/10 border-[var(--color-accent)]/30">
        <h3 className="font-semibold text-[var(--color-accent)] mb-2">Key Takeaway</h3>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Each wrong decision in military service has consequences. Understanding the
          decision tree helps you make better choices under pressure. The correct
          path always aligns with the Defence Act regulations.
        </p>
      </div>
    </div>
  );
}
