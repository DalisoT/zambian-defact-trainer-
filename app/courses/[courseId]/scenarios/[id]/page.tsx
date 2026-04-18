'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useProgress } from '@/context/ProgressContext';
import { useDailyChallenge } from '@/hooks/useDailyChallenge';
import { Choice } from '@/lib/scenarios';
import { COURSES, getScenarioByIdFromAnyCourse } from '@/lib/courses';
import { ChevronLeft, CheckCircle, XCircle, AlertCircle, BookOpen, Scale } from 'lucide-react';
import Link from 'next/link';

type Step = 'situation' | 'choices' | 'result';

export default function CourseScenarioDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, addXP, completeScenario, recordFailure, isOnCooldown } = useProgress();
  const { dailyChallenge, todaysScenario, completeWithBonus } = useDailyChallenge();

  const courseId = params.courseId as string;
  const scenarioId = params.id as string;
  const scenario = getScenarioByIdFromAnyCourse(scenarioId);

  const course = COURSES.find(c => c.id === courseId);

  const [step, setStep] = useState<Step>('situation');
  const [selectedChoice, setSelectedChoice] = useState<Choice | null>(null);
  const [showXPToast, setShowXPToast] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);
  const [attemptCount, setAttemptCount] = useState(0);
  const [showBonusToast, setShowBonusToast] = useState(false);

  // Check if this is today's daily challenge
  const isDailyChallenge = todaysScenario?.id === scenario?.id;
  const canEarnDailyBonus = isDailyChallenge && dailyChallenge && !dailyChallenge.completed && selectedChoice?.is_correct;

  useEffect(() => {
    if (scenario && isOnCooldown(scenario.id)) {
      router.push(`/courses/${courseId}/scenarios`);
    }
  }, [scenario, isOnCooldown, router, courseId]);

  if (!scenario) {
    return (
      <div className="px-4 py-6 max-w-4xl mx-auto">
        <div className="card p-8 text-center">
          <AlertCircle size={48} className="mx-auto mb-4 text-[var(--color-error)]" />
          <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">
            Scenario Not Found
          </h2>
          <p className="text-[var(--color-text-secondary)] mb-4">
            This scenario does not exist or has been removed.
          </p>
          <Link href={`/courses/${courseId}/scenarios`} className="btn btn-primary">
            Back to Scenarios
          </Link>
        </div>
      </div>
    );
  }

  const isCompleted = user?.completedScenarios.includes(scenario.id);
  const baseXP = 75;
  const multiplier = scenario.xp_multiplier;
  const correctXP = Math.round(baseXP * multiplier);

  const handleSelectChoice = (choice: Choice) => {
    setSelectedChoice(choice);
  };

  const handleConfirm = () => {
    if (!selectedChoice) return;

    if (selectedChoice.is_correct) {
      let totalXP = correctXP;

      // Award daily challenge bonus if applicable
      if (canEarnDailyBonus) {
        totalXP += 75;
        completeWithBonus();
        setShowBonusToast(true);
        setTimeout(() => setShowBonusToast(false), 2000);
      }

      setXpEarned(totalXP);
      addXP(totalXP);
      completeScenario(scenario.id, selectedChoice.id, true, totalXP);
      setShowXPToast(true);
      setTimeout(() => setShowXPToast(false), 1500);
    } else {
      recordFailure(scenario.id);
      setAttemptCount((prev) => prev + 1);
    }

    setStep('result');
  };

  const handleContinue = () => {
    router.push(`/courses/${courseId}/scenarios`);
  };

  const handleRetry = () => {
    setSelectedChoice(null);
    setStep('choices');
  };

  const roleColors = {
    officer: 'badge-officer',
    soldier: 'badge-soldier',
    both: 'bg-[var(--color-secondary)] text-[var(--color-accent)]',
  };

  const difficultyColors = {
    easy: 'badge-difficulty-easy',
    medium: 'badge-difficulty-medium',
    hard: 'badge-difficulty-hard',
  };

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* XP Toast */}
      {showXPToast && (
        <div className="xp-toast xp-toast-positive animate-float-up">
          +{xpEarned} XP
        </div>
      )}

      {/* Daily Bonus Toast */}
      {showBonusToast && (
        <div className="xp-toast xp-toast-bonus animate-float-up" style={{ top: '120px' }}>
          🏆 Daily Challenge Complete! +75 Bonus XP!
        </div>
      )}

      {/* Back Button */}
      <Link
        href={`/courses/${courseId}/scenarios`}
        className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
      >
        <ChevronLeft size={20} />
        <span>Back to {course?.title || 'Scenarios'}</span>
      </Link>

      {/* Header */}
      <div>
        <div className="flex flex-wrap items-center gap-2 mb-3">
          {course && (
            <span className="badge bg-[var(--color-accent)] text-[var(--color-secondary)]">
              {course.title}
            </span>
          )}
          <span className={`badge ${roleColors[scenario.role]}`}>
            {scenario.role === 'both' ? 'All Ranks' : scenario.role.charAt(0).toUpperCase() + scenario.role.slice(1)}
          </span>
          <span className={`badge ${difficultyColors[scenario.difficulty]}`}>
            {scenario.difficulty.charAt(0).toUpperCase() + scenario.difficulty.slice(1)}
          </span>
          <span className="px-2 py-0.5 rounded bg-[var(--color-surface-elevated)] text-[var(--color-text-secondary)] text-xs">
            {scenario.category}
          </span>
          {scenario.xp_multiplier > 1 && (
            <span className="badge bg-[var(--color-accent)] text-[var(--color-secondary)]">
              {scenario.xp_multiplier}x XP
            </span>
          )}
        </div>

        <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
          {scenario.title}
        </h1>

        {isCompleted && (
          <div className="flex items-center gap-2 mt-2 text-[var(--color-success)]">
            <CheckCircle size={18} />
            <span className="text-sm">Completed</span>
          </div>
        )}
      </div>

      {/* Content Based on Step */}
      {step === 'situation' && (
        <div className="card p-6 space-y-6 animate-fade-in">
          <div>
            <h2 className="text-sm font-semibold text-[var(--color-accent)] mb-3 flex items-center gap-2">
              <BookOpen size={16} />
              SITUATION
            </h2>
            <p className="text-[var(--color-text-primary)] leading-relaxed whitespace-pre-wrap">
              {scenario.situation}
            </p>
          </div>

          <button
            onClick={() => setStep('choices')}
            className="btn btn-primary w-full"
          >
            Analyze Situation
          </button>
        </div>
      )}

      {step === 'choices' && (
        <div className="space-y-4 animate-fade-in">
          <div className="card p-5">
            <h2 className="text-sm font-semibold text-[var(--color-accent)] mb-3 flex items-center gap-2">
              <AlertCircle size={16} />
              WHAT WOULD YOU DO?
            </h2>
            <p className="text-[var(--color-text-secondary)] text-sm">
              Select the most appropriate course of action.
            </p>
          </div>

          <div className="space-y-3 stagger-children">
            {scenario.choices.map((choice, index) => (
              <button
                key={choice.id}
                onClick={() => handleSelectChoice(choice)}
                className={`choice-btn animate-fade-in-up ${
                  selectedChoice?.id === choice.id ? 'selected' : ''
                }`}
                disabled={step !== 'choices'}
              >
                <div className="flex items-start gap-3">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--color-surface-elevated)] flex items-center justify-center font-bold text-sm">
                    {String.fromCharCode(65 + index)}
                  </span>
                  <span className="text-left">{choice.text}</span>
                </div>
              </button>
            ))}
          </div>

          {selectedChoice && (
            <button
              onClick={handleConfirm}
              className="btn btn-accent w-full mt-4"
            >
              Confirm Decision
            </button>
          )}
        </div>
      )}

      {step === 'result' && selectedChoice && (
        <div className="space-y-4 animate-slide-in-right">
          {/* Result Header */}
          <div
            className={`card p-5 ${
              selectedChoice.is_correct
                ? 'border-[var(--color-success)]'
                : 'border-[var(--color-error)]'
            }`}
          >
            <div className="flex items-center gap-3 mb-4">
              {selectedChoice.is_correct ? (
                <>
                  <CheckCircle size={32} className="text-[var(--color-success)]" />
                  <div>
                    <h2 className="text-xl font-bold text-[var(--color-success)]">
                      Correct Decision
                    </h2>
                    <p className="text-sm text-[var(--color-success)] opacity-80">
                      +{correctXP} XP earned
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <XCircle size={32} className="text-[var(--color-error)]" />
                  <div>
                    <h2 className="text-xl font-bold text-[var(--color-error)]">
                      Incorrect Decision
                    </h2>
                    <p className="text-sm text-[var(--color-error)] opacity-80">
                      Review the legal basis below
                    </p>
                  </div>
                </>
              )}
            </div>

            <p className="text-[var(--color-text-primary)] leading-relaxed">
              {selectedChoice.consequence}
            </p>
          </div>

          {/* Show Correct Answer if Wrong */}
          {!selectedChoice.is_correct && (
            <div className="card p-5 border-[var(--color-success)]">
              <h3 className="text-sm font-semibold text-[var(--color-success)] mb-3">
                Correct Answer
              </h3>
              <p className="text-[var(--color-text-primary)]">
                {scenario.choices.find((c) => c.is_correct)?.text}
              </p>
            </div>
          )}

          {/* Legal Basis */}
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-[var(--color-accent)] mb-3 flex items-center gap-2">
              <Scale size={16} />
              LEGAL BASIS
            </h3>
            <div className="legal-box mb-4">
              <p className="text-[var(--color-text-primary)] text-sm">
                {selectedChoice.legal_basis}
              </p>
            </div>
            <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed">
              {selectedChoice.explanation}
            </p>
          </div>

          {/* Law Reference */}
          {scenario.law_reference && (
            <div className="card p-5 bg-[var(--color-surface-elevated)]">
              <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-2">
                Law Reference
              </h3>
              <p className="text-[var(--color-accent)] font-mono text-sm">
                {scenario.law_reference}
              </p>
              {scenario.legal_text && (
                <div className="mt-3 pt-3 border-t border-[rgba(139,148,158,0.2)]">
                  <p className="text-[var(--color-text-secondary)] text-xs italic leading-relaxed">
                    {scenario.legal_text}
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Learning Points */}
          {scenario.learning_points && scenario.learning_points.length > 0 && (
            <div className="card p-5">
              <h3 className="text-sm font-semibold text-[var(--color-text-primary)] mb-3">
                Key Learning Points
              </h3>
              <ul className="space-y-2">
                {scenario.learning_points.map((point, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm text-[var(--color-text-secondary)]">
                    <span className="text-[var(--color-accent)]">•</span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            {!selectedChoice.is_correct && attemptCount < 3 && (
              <button onClick={handleRetry} className="btn btn-secondary flex-1">
                Try Again
              </button>
            )}
            <button onClick={handleContinue} className="btn btn-primary flex-1">
              Continue
            </button>
          </div>

          {!selectedChoice.is_correct && attemptCount >= 3 && (
            <p className="text-center text-sm text-[var(--color-warning)]">
              This scenario is now locked for 24 hours. Review the material above.
            </p>
          )}
        </div>
      )}
    </div>
  );
}