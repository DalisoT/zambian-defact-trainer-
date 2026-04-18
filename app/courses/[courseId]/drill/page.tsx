'use client';

import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'next/navigation';
import { useProgress } from '@/context/ProgressContext';
import { getCourse } from '@/lib/courses';
import { ChevronLeft, Zap, CheckCircle, XCircle, Trophy, RotateCcw, ChevronRight, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CourseDrillPage() {
  const params = useParams();
  const router = useRouter();
  const { addXP, isLoading, user } = useProgress();

  const courseId = params.courseId as string;
  const course = getCourse(courseId);

  const [isActive, setIsActive] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [questions, setQuestions] = useState<any[]>([]);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [sessionXP, setSessionXP] = useState(0);

  const TOTAL_QUESTIONS = 10;
  const TIME_PER_QUESTION = 60;

  const generateQuestions = useCallback(() => {
    if (!course) return [];
    const shuffled = [...course.drillQuestions].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(shuffled.length, TOTAL_QUESTIONS));
  }, [course]);

  const startDrill = () => {
    setQuestions(generateQuestions());
    setQuestionIndex(0);
    setScore(0);
    setStreak(0);
    setSessionComplete(false);
    setIsActive(true);
    setSelectedIndex(null);
    setShowResult(false);
    setTimeLeft(TIME_PER_QUESTION);
  };

  const handleSelect = (index: number) => {
    if (showResult) return;
    setSelectedIndex(index);
  };

  const handleConfirm = () => {
    const currentQ = questions[questionIndex];
    if (selectedIndex === null) return;

    const isCorrect = selectedIndex === currentQ.correctIndex;

    if (isCorrect) {
      const earnedXP = 30 + (streak * 10);
      addXP(earnedXP);
      setScore(prev => prev + 1);
      setStreak(prev => prev + 1);
    } else {
      setStreak(0);
    }

    setShowResult(true);
  };

  const handleNext = () => {
    if (questionIndex + 1 >= TOTAL_QUESTIONS) {
      if (user && questions.length > 0) {
        const xpEarned = score * 20 + (score * 2);
        setSessionXP(xpEarned);
      }
      setSessionComplete(true);
    } else {
      setQuestionIndex(prev => prev + 1);
      setSelectedIndex(null);
      setShowResult(false);
      setTimeLeft(TIME_PER_QUESTION);
    }
  };

  // Timer effect
  useEffect(() => {
    if (!isActive || showResult || sessionComplete) return;

    if (timeLeft <= 0) {
      setShowResult(true);
      setStreak(0);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, timeLeft, showResult, sessionComplete]);

  const getTimerColor = () => {
    if (timeLeft > 20) return 'var(--color-success)';
    if (timeLeft > 10) return 'var(--color-warning)';
    return 'var(--color-error)';
  };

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

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-12 h-12 border-4 border-[var(--color-primary)] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  // Session Complete Screen
  if (sessionComplete) {
    const percentage = Math.round((score / TOTAL_QUESTIONS) * 100);

    return (
      <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
        <div className="card p-8 text-center">
          <Trophy size={64} className="mx-auto mb-4 text-[var(--color-accent)]" />
          <h2 className="text-2xl font-bold text-[var(--color-text-primary)] mb-2">
            Drill Complete!
          </h2>
          <p className="text-[var(--color-text-secondary)] mb-6">
            {course.title} - {percentage >= 80 ? 'Excellent!' : percentage >= 60 ? 'Good effort!' : 'Keep practicing!'}
          </p>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div>
              <p className="text-3xl font-bold text-[var(--color-success)]">{score}</p>
              <p className="text-xs text-[var(--color-text-secondary)]">Correct</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[var(--color-error)]">{TOTAL_QUESTIONS - score}</p>
              <p className="text-xs text-[var(--color-text-secondary)]">Wrong</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-[var(--color-accent)]">{percentage}%</p>
              <p className="text-xs text-[var(--color-text-secondary)]">Score</p>
            </div>
          </div>

          {sessionXP > 0 && (
            <div className="mb-4 p-3 bg-[var(--color-accent)]/10 rounded-lg">
              <p className="text-[var(--color-accent)] font-semibold">+{sessionXP} XP Earned</p>
            </div>
          )}

          <div className="flex gap-3">
            <button onClick={startDrill} className="btn btn-secondary flex-1 gap-2">
              <RotateCcw size={18} />
              Try Again
            </button>
            <Link href={`/courses/${courseId}`} className="btn btn-accent flex-1 gap-2">
              Back to Course
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Category Selection Screen
  if (!isActive) {
    return (
      <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
        <Link
          href={`/courses/${courseId}`}
          className="flex items-center gap-2 text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
        >
          <ChevronLeft size={20} />
          <span>Back to {course.title}</span>
        </Link>

        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
          {course.icon} {course.title} - Drill
        </h1>

        <div className="card p-8 text-center">
          <BookOpen size={48} className="mx-auto mb-4 text-[var(--color-primary)]" />
          <h2 className="text-xl font-bold text-[var(--color-text-primary)] mb-2">
            {course.title} Drill
          </h2>
          <p className="text-[var(--color-text-secondary)] mb-6">
            Test your knowledge with {course.drillQuestions.length} recall questions
          </p>

          <div className="bg-[var(--color-surface-elevated)] rounded-lg p-4 mb-6">
            <h3 className="font-medium text-[var(--color-text-primary)] mb-2">Rules</h3>
            <ul className="space-y-1 text-sm text-[var(--color-text-secondary)]">
              <li>• {TOTAL_QUESTIONS} questions per session</li>
              <li>• {TIME_PER_QUESTION} seconds per question</li>
              <li>• +20 XP per correct answer</li>
              <li>• Streak bonus: +5 XP per consecutive correct</li>
            </ul>
          </div>

          <button
            onClick={startDrill}
            className="btn btn-accent w-full gap-2"
            disabled={course.drillQuestions.length === 0}
          >
            <Zap size={18} />
            Start Drill
            <ChevronRight size={18} />
          </button>

          {course.drillQuestions.length === 0 && (
            <p className="text-sm text-[var(--color-text-muted)] mt-2">
              No drill questions available for this course yet.
            </p>
          )}
        </div>
      </div>
    );
  }

  // Active Drill Screen
  const currentQuestion = questions[questionIndex];
  if (!currentQuestion) return null;

  const timerProgress = (timeLeft / TIME_PER_QUESTION) * 100;
  const circumference = 2 * Math.PI * 28;
  const strokeDashoffset = circumference * (1 - timerProgress / 100);

  return (
    <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="text-sm text-[var(--color-text-secondary)]">
            Question {questionIndex + 1}/{TOTAL_QUESTIONS}
          </span>
          <span className="badge bg-[var(--color-accent)] text-[var(--color-secondary)]">
            {course.title}
          </span>
        </div>

        <div className="flex items-center gap-4">
          {streak > 0 && (
            <span className="text-sm text-[var(--color-warning)] flex items-center gap-1">
              {streak} streak
            </span>
          )}
          <span className="text-sm text-[var(--color-text-secondary)]">
            Score: {score}
          </span>
        </div>
      </div>

      {/* Timer */}
      <div className="flex justify-center">
        <div className="timer">
          <svg className="timer-circle" width="64" height="64" viewBox="0 0 64 64">
            <circle
              className="timer-bg"
              cx="32"
              cy="32"
              r="28"
            />
            <circle
              className={`timer-progress ${timeLeft <= 10 ? 'danger' : timeLeft <= 20 ? 'warning' : ''}`}
              cx="32"
              cy="32"
              r="28"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ stroke: getTimerColor() }}
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="text-xl font-bold"
              style={{ color: getTimerColor() }}
            >
              {timeLeft}
            </span>
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="card p-5">
        <p className="text-[var(--color-text-primary)] leading-relaxed">
          {currentQuestion.question}
        </p>
        <p className="text-xs text-[var(--color-text-muted)] mt-2">
          {currentQuestion.category} • {currentQuestion.reference || currentQuestion.lawReference}
        </p>
      </div>

      {/* Options */}
      <div className="space-y-3">
        {currentQuestion.options.map((option: string, index: number) => {
          const isSelected = selectedIndex === index;
          const isCorrectAnswer = index === currentQuestion.correctIndex;

          let btnClass = 'choice-btn';
          if (showResult) {
            if (isCorrectAnswer) {
              btnClass += ' correct';
            } else if (isSelected && !isCorrectAnswer) {
              btnClass += ' wrong';
            }
          } else if (isSelected) {
            btnClass += ' selected';
          }

          return (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              className={btnClass}
              disabled={showResult}
            >
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--color-surface-elevated)] flex items-center justify-center font-bold text-sm">
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="text-left">{option}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Explanation (shown after answer) */}
      {showResult && (
        <div className="card p-4 border-[var(--color-accent)]">
          <h4 className="text-sm font-semibold text-[var(--color-accent)] mb-2">Explanation</h4>
          <p className="text-sm text-[var(--color-text-secondary)]">
            {currentQuestion.explanation}
          </p>
        </div>
      )}

      {/* Result Feedback */}
      {showResult && (
        <div className={`card p-4 ${selectedIndex === currentQuestion.correctIndex ? 'border-[var(--color-success)]' : 'border-[var(--color-error)]'}`}>
          <div className="flex items-center gap-3">
            {selectedIndex === currentQuestion.correctIndex ? (
              <>
                <CheckCircle size={24} className="text-[var(--color-success)]" />
                <div>
                  <p className="font-semibold text-[var(--color-success)]">Correct!</p>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    +{20 + (streak * 5)} XP earned
                  </p>
                </div>
              </>
            ) : (
              <>
                <XCircle size={24} className="text-[var(--color-error)]" />
                <div>
                  <p className="font-semibold text-[var(--color-error)]">Incorrect</p>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    Correct: {currentQuestion.options[currentQuestion.correctIndex]}
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Action Button */}
      {!showResult && selectedIndex !== null && (
        <button onClick={handleConfirm} className="btn btn-accent w-full">
          Confirm Answer
        </button>
      )}

      {showResult && (
        <button onClick={handleNext} className="btn btn-primary w-full">
          {questionIndex + 1 >= TOTAL_QUESTIONS ? 'See Results' : 'Next Question'}
        </button>
      )}
    </div>
  );
}