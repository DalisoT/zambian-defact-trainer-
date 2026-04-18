'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useProgress, ENLISTED_RANKS, OFFICER_RANKS } from '@/context/ProgressContext';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  Shield,
  Users,
  Target,
  Flame,
  BookOpen,
  Zap,
  Award,
} from 'lucide-react';
import Link from 'next/link';

interface OnboardingStep {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const STEPS: OnboardingStep[] = [
  {
    id: 'welcome',
    title: 'Welcome to Defence Act Training',
    description: 'Your journey to mastering military law and protocols starts here. Learn through realistic scenarios and earn XP as you progress.',
    icon: <Award size={48} className="text-[var(--color-accent)]" />,
  },
  {
    id: 'role',
    title: 'Choose Your Role',
    description: 'Select whether you are training as an Officer or as an enlisted Soldier. Your role determines which scenarios are relevant to you.',
    icon: <Users size={48} className="text-[var(--color-accent)]" />,
  },
  {
    id: 'scenarios',
    title: 'Learn Through Scenarios',
    description: 'Each scenario presents a realistic military situation. Read carefully, then choose the best course of action. Your decisions affect your career!',
    icon: <Target size={48} className="text-[var(--color-accent)]" />,
  },
  {
    id: 'consequences',
    title: 'Every Choice Matters',
    description: 'Wrong decisions have consequences that ripple through your career. Build good habits early and avoid the pitfalls that catch many soldiers.',
    icon: <Flame size={48} className="text-[var(--color-accent)]" />,
  },
  {
    id: 'progression',
    title: 'Rise Through the Ranks',
    description: 'Earn XP, complete achievements, and rise from Private to General. Each rank unlocks new responsibilities and challenges.',
    icon: <Zap size={48} className="text-[var(--color-accent)]" />,
  },
  {
    id: 'ready',
    title: 'You\'re Ready!',
    description: 'Remember: every expert was once a beginner. Take your time, learn from mistakes, and most importantly — enjoy the journey.',
    icon: <CheckCircle size={48} className="text-[var(--color-success)]" />,
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const { user, login: signIn } = useProgress();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedRole, setSelectedRole] = useState<'officer' | 'soldier' | null>(null);
  const [name, setName] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  const step = STEPS[currentStep];
  const isLastStep = currentStep === STEPS.length - 1;
  const isRoleStep = step.id === 'role';

  useEffect(() => {
    // Check if user has already completed onboarding
    const hasOnboarded = localStorage.getItem('onboarding-complete');
    if (hasOnboarded && user) {
      router.push('/');
    }
  }, [user, router]);

  const handleNext = () => {
    if (isRoleStep && selectedRole) {
      // Save role selection
      localStorage.setItem('pending-role', selectedRole);
      if (name.trim()) {
        localStorage.setItem('pending-name', name.trim());
      }
    }

    if (isLastStep) {
      localStorage.setItem('onboarding-complete', 'true');
      setIsComplete(true);
      // Redirect after showing completion
      setTimeout(() => {
        router.push('/');
      }, 1500);
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const canProceed = isRoleStep ? !!selectedRole : true;

  return (
    <div className="min-h-screen bg-[var(--color-background)] flex flex-col">
      {/* Progress Bar */}
      <div className="p-4">
        <div className="h-1 bg-[var(--color-surface)] rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--color-accent)] transition-all duration-300"
            style={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
          />
        </div>
        <p className="text-xs text-[var(--color-text-muted)] mt-2 text-center">
          Step {currentStep + 1} of {STEPS.length}
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
        <div className="w-full max-w-md text-center space-y-6">
          {/* Icon */}
          <div className="flex justify-center">
            <div className="w-24 h-24 rounded-full bg-[var(--color-surface)] flex items-center justify-center">
              {step.icon}
            </div>
          </div>

          {/* Title */}
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
            {step.title}
          </h1>

          {/* Description */}
          <p className="text-[var(--color-text-secondary)] leading-relaxed">
            {step.description}
          </p>

          {/* Role Selection (only on role step) */}
          {isRoleStep && (
            <div className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setSelectedRole('officer')}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    selectedRole === 'officer'
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10'
                      : 'border-[rgba(139,148,158,0.2)] hover:border-[var(--color-accent)]'
                  }`}
                >
                  <Shield size={32} className={`mb-2 ${selectedRole === 'officer' ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-secondary)]'}`} />
                  <p className="font-semibold text-[var(--color-text-primary)]">Officer</p>
                  <p className="text-xs text-[var(--color-text-secondary)]">2LT to General</p>
                </button>

                <button
                  onClick={() => setSelectedRole('soldier')}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${
                    selectedRole === 'soldier'
                      ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10'
                      : 'border-[rgba(139,148,158,0.2)] hover:border-[var(--color-accent)]'
                  }`}
                >
                  <Users size={32} className={`mb-2 ${selectedRole === 'soldier' ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-secondary)]'}`} />
                  <p className="font-semibold text-[var(--color-text-primary)]">Soldier</p>
                  <p className="text-xs text-[var(--color-text-secondary)]">PTE to Sergeant Major</p>
                </button>
              </div>

              {/* Name Input */}
              <div className="pt-2">
                <input
                  type="text"
                  placeholder="Enter your name (optional)"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 bg-[var(--color-surface)] border border-[rgba(139,148,158,0.2)] rounded-lg text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)]"
                />
              </div>
            </div>
          )}

          {/* Ready step - show role description */}
          {step.id === 'ready' && selectedRole && (
            <div className="card p-4 bg-[var(--color-surface-elevated)] text-left">
              <p className="text-sm text-[var(--color-text-primary)] font-medium mb-2">
                {selectedRole === 'officer' ? 'Officer Training' : 'Soldier Training'}
              </p>
              <p className="text-xs text-[var(--color-text-secondary)]">
                {selectedRole === 'officer'
                  ? 'You\'ll learn command responsibility, leadership decisions, and how to guide your unit through legal and ethical challenges.'
                  : 'You\'ll learn military discipline, obedience to orders, and your rights and duties as an enlisted soldier under the Defence Act.'}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation */}
      <div className="p-6 flex gap-4">
        {currentStep > 0 && !isComplete && (
          <button
            onClick={handlePrevious}
            className="btn btn-secondary flex-1 gap-2"
          >
            <ChevronLeft size={18} />
            Back
          </button>
        )}

        <button
          onClick={handleNext}
          disabled={!canProceed}
          className={`btn flex-1 gap-2 ${canProceed ? 'btn-accent' : 'btn-secondary opacity-50'}`}
        >
          {isComplete ? (
            <>
              <CheckCircle size={18} />
              Getting Started...
            </>
          ) : isLastStep ? (
            <>
              Get Started
              <Zap size={18} />
            </>
          ) : (
            <>
              Next
              <ChevronRight size={18} />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
