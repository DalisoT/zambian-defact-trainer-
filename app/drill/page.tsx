'use client';

import { useState, useEffect, useCallback } from 'react';
import { useProgress } from '@/context/ProgressContext';
import { scenarios, getCategories, Scenario, Choice } from '@/lib/scenarios';
import { drillQuestions, getDrillCategories, DrillQuestion as RecallQuestion } from '@/lib/drillQuestions';
import { Zap, CheckCircle, XCircle, Trophy, RotateCcw, ChevronRight, Crown, BookOpen } from 'lucide-react';
import Link from 'next/link';
import { saveDrillScore, syncLeaderboardToCloud } from '@/lib/leaderboard';
import { useRouter } from 'next/navigation';

type DrillMode = 'scenario' | 'recall';

interface ScenarioDrillQuestion {
  type: 'scenario';
  scenario: Scenario;
  correctChoice: Choice;
  choices: Choice[];
}

interface RecallDrillQuestion {
  type: 'recall';
  question: RecallQuestion;
  selectedIndex: number | null;
}

type DrillQuestionCombined = ScenarioDrillQuestion | RecallDrillQuestion;

export default function DrillPage() {
  const router = useRouter();
  const { addXP, isLoading, user } = useProgress();
  const [drillMode, setDrillMode] = useState<DrillMode>('recall');
  const [isActive, setIsActive] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [selectedChoice, setSelectedChoice] = useState<Choice | null>(null);
  const [selectedRecallIndex, setSelectedRecallIndex] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [questions, setQuestions] = useState<DrillQuestionCombined[]>([]);
  const [sessionComplete, setSessionComplete] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [sessionXP, setSessionXP] = useState(0);

  // Adaptive difficulty state
  const [consecutiveCorrect, setConsecutiveCorrect] = useState(0);
  const [consecutiveWrong, setConsecutiveWrong] = useState(0);
  const [currentDifficulty, setCurrentDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [difficultyLabel, setDifficultyLabel] = useState('');

  const allCategories = ['All', ...new Set([...getCategories(), ...getDrillCategories()])];
  const TOTAL_QUESTIONS = 15;
  const TIME_PER_QUESTION = 60;

  const generateScenarioQuestions = useCallback(() => {
    let pool = selectedCategory === 'All'
      ? [...scenarios]
      : scenarios.filter(s => s.category === selectedCategory);

    pool = pool.sort(() => Math.random() - 0.5).slice(0, Math.min(pool.length, TOTAL_QUESTIONS));

    return pool.map(scenario => {
      const correctChoice = scenario.choices.find(c => c.is_correct)!;
      const wrongChoices = scenario.choices.filter(c => !c.is_correct);
      const selectedWrong = wrongChoices.sort(() => Math.random() - 0.5).slice(0, 2);
      const choices = [correctChoice, ...selectedWrong].sort(() => Math.random() - 0.5);

      return {
        type: 'scenario' as const,
        scenario,
        correctChoice,
        choices,
      };
    });
  }, [selectedCategory]);

  const generateRecallQuestions = useCallback(() => {
    let pool = selectedCategory === 'All'
      ? [...drillQuestions]
      : drillQuestions.filter(q => q.category.toLowerCase() === selectedCategory.toLowerCase());

    pool = pool.sort(() => Math.random() - 0.5).slice(0, Math.min(pool.length, TOTAL_QUESTIONS));

    return pool.map(question => ({
      type: 'recall' as const,
      question,
      selectedIndex: null,
    }));
  }, [selectedCategory]);

  const generateQuestions = useCallback(() => {
    return drillMode === 'scenario'
      ? generateScenarioQuestions()
      : generateRecallQuestions();
  }, [drillMode, generateScenarioQuestions, generateRecallQuestions]);

  const startDrill = () => {
    setQuestions(generateQuestions());
    setQuestionIndex(0);
    setScore(0);
    setStreak(0);
    setSessionComplete(false);
    setIsActive(true);
    setSelectedChoice(null);
    setSelectedRecallIndex(null);
    setShowResult(false);
    setTimeLeft(TIME_PER_QUESTION);
  };

  const handleSelectScenario = (choice: Choice) => {
    if (showResult) return;
    setSelectedChoice(choice);
  };

  const handleSelectRecall = (index: number) => {
    if (showResult) return;
    setSelectedRecallIndex(index);
  };

  const handleConfirm = () => {
    const currentQ = questions[questionIndex];
    if (!currentQ) return;

    let isCorrect = false;

    if (currentQ.type === 'scenario') {
      isCorrect = selectedChoice?.id === currentQ.correctChoice.id;
    } else {
      isCorrect = selectedRecallIndex === currentQ.question.correctIndex;
    }

    if (isCorrect) {
      const earnedXP = 30 + (streak * 10);
      addXP(earnedXP);
      setScore(prev => prev + 1);
      setStreak(prev => prev + 1);

      // Adaptive difficulty: track consecutive correct
      const newConsecutiveCorrect = consecutiveCorrect + 1;
      const newConsecutiveWrong = 0;
      setConsecutiveCorrect(newConsecutiveCorrect);
      setConsecutiveWrong(newConsecutiveWrong);

      // Increase difficulty after 5 consecutive correct
      if (newConsecutiveCorrect >= 5 && currentDifficulty !== 'hard') {
        setCurrentDifficulty('hard');
        setDifficultyLabel('🔥 Hard Mode Active!');
      } else if (newConsecutiveCorrect >= 3 && currentDifficulty === 'easy') {
        setCurrentDifficulty('medium');
        setDifficultyLabel('⭐ Medium Mode');
      }
    } else {
      setStreak(0);

      // Adaptive difficulty: track consecutive wrong
      const newConsecutiveWrong = consecutiveWrong + 1;
      const newConsecutiveCorrect = 0;
      setConsecutiveWrong(newConsecutiveWrong);
      setConsecutiveCorrect(newConsecutiveCorrect);

      // Decrease difficulty after 3 consecutive wrong
      if (newConsecutiveWrong >= 3 && currentDifficulty !== 'easy') {
        setCurrentDifficulty('easy');
        setDifficultyLabel('📚 Easy Mode - Keep Learning!');
      } else if (newConsecutiveWrong >= 2 && currentDifficulty === 'hard') {
        setCurrentDifficulty('medium');
        setDifficultyLabel('⭐ Medium Mode');
      }
    }

    setShowResult(true);
  };

  const handleNext = () => {
    if (questionIndex + 1 >= TOTAL_QUESTIONS) {
      if (user && questions.length > 0) {
        const xpEarned = score * 20 + (score * 2);
        setSessionXP(xpEarned);
        saveDrillScore(user.id, user.name, score, TOTAL_QUESTIONS, selectedCategory);
        // Sync to cloud if user is logged in
        if (user.serviceNumber) {
          syncLeaderboardToCloud(user.id);
        }
      }
      setSessionComplete(true);
    } else {
      setQuestionIndex(prev => prev + 1);
      setSelectedChoice(null);
      setSelectedRecallIndex(null);
      setShowResult(false);
      setTimeLeft(TIME_PER_QUESTION);
    }
  };

  // Timer effect
  useEffect(() => {
    if (!isActive || showResult || sessionComplete) return;

    if (timeLeft <= 0) {
      setShowResult(true);
      setSelectedChoice(null);
      setSelectedRecallIndex(null);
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
            {percentage >= 80 ? 'Excellent performance!' :
             percentage >= 60 ? 'Good effort!' :
             'Keep practicing!'}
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
            <Link href="/leaderboard" className="btn btn-accent flex-1 gap-2">
              <Crown size={18} />
              Leaderboard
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
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] flex items-center gap-2">
          <Zap size={24} className="text-[var(--color-accent)]" />
          Drill Mode
        </h1>

        {/* Mode Selection */}
        <div className="card p-5">
          <h2 className="font-semibold text-[var(--color-text-primary)] mb-3">
            Select Drill Type
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setDrillMode('recall')}
              className={`p-4 rounded-lg border-2 transition-all ${
                drillMode === 'recall'
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10'
                  : 'border-[var(--color-surface-elevated)] hover:border-[var(--color-primary)]'
              }`}
            >
              <BookOpen size={24} className={`mx-auto mb-2 ${drillMode === 'recall' ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'}`} />
              <div className="font-semibold text-[var(--color-text-primary)]">Recall Mode</div>
              <div className="text-xs text-[var(--color-text-muted)]">Test your legal knowledge</div>
            </button>
            <button
              onClick={() => setDrillMode('scenario')}
              className={`p-4 rounded-lg border-2 transition-all ${
                drillMode === 'scenario'
                  ? 'border-[var(--color-accent)] bg-[var(--color-accent)]/10'
                  : 'border-[var(--color-surface-elevated)] hover:border-[var(--color-primary)]'
              }`}
            >
              <Zap size={24} className={`mx-auto mb-2 ${drillMode === 'scenario' ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'}`} />
              <div className="font-semibold text-[var(--color-text-primary)]">Scenario Mode</div>
              <div className="text-xs text-[var(--color-text-muted)]">Apply law to situations</div>
            </button>
          </div>
        </div>

        <div className="card p-5">
          <h2 className="font-semibold text-[var(--color-text-primary)] mb-3">
            Select Category
          </h2>

          <div className="grid grid-cols-2 gap-2 mb-6">
            {allCategories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`p-3 rounded-lg border text-sm font-medium transition-all ${
                  selectedCategory === category
                    ? 'border-[var(--color-accent)] bg-[var(--color-accent)] text-[var(--color-secondary)]'
                    : 'border-[var(--color-surface-elevated)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)]'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="bg-[var(--color-surface-elevated)] rounded-lg p-4 mb-6">
            <h3 className="font-medium text-[var(--color-text-primary)] mb-2">Rules</h3>
            <ul className="space-y-1 text-sm text-[var(--color-text-secondary)]">
              <li>• {TOTAL_QUESTIONS} questions per session</li>
              <li>• {TIME_PER_QUESTION} seconds per question</li>
              <li>• +20 XP per correct answer</li>
              <li>• Streak bonus: +5 XP per consecutive correct</li>
              <li>• 3 wrong answers = session ends</li>
            </ul>
          </div>

          <button onClick={startDrill} className="btn btn-primary w-full gap-2">
            Start Drill
            <ChevronRight size={18} />
          </button>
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
            {drillMode === 'recall' ? 'Recall' : 'Scenario'}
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

      {/* Adaptive Difficulty Indicator */}
      {difficultyLabel && (
        <div className={`card p-3 text-center ${
          currentDifficulty === 'hard' ? 'bg-[var(--color-error)]/10 border border-[var(--color-error)]/30' :
          currentDifficulty === 'easy' ? 'bg-[var(--color-success)]/10 border border-[var(--color-success)]/30' :
          'bg-[var(--color-accent)]/10 border border-[var(--color-accent)]/30'
        }`}>
          <p className={`font-semibold ${
            currentDifficulty === 'hard' ? 'text-[var(--color-error)]' :
            currentDifficulty === 'easy' ? 'text-[var(--color-success)]' :
            'text-[var(--color-accent)]'
          }`}>
            {difficultyLabel}
          </p>
          <p className="text-xs text-[var(--color-text-muted)] mt-1">
            {consecutiveCorrect >= 3 ? `${5 - consecutiveCorrect} more correct to increase difficulty` :
             consecutiveWrong >= 2 ? `${3 - consecutiveWrong} more wrong to decrease difficulty` :
             'Keep going to adjust difficulty'}
          </p>
        </div>
      )}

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

      {/* SCENARIO MODE */}
      {currentQuestion.type === 'scenario' && (
        <>
          {/* Question */}
          <div className="card p-5 max-h-48 overflow-y-auto">
            <p className="text-[var(--color-text-primary)] leading-relaxed whitespace-pre-wrap">
              {currentQuestion.scenario.situation}
            </p>
          </div>

          {/* Choices */}
          <div className="space-y-3">
            {currentQuestion.choices.map((choice, index) => {
              const isSelected = selectedChoice?.id === choice.id;
              const isCorrectAnswer = choice.id === currentQuestion.correctChoice.id;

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
                  key={choice.id}
                  onClick={() => handleSelectScenario(choice)}
                  className={btnClass}
                  disabled={showResult}
                >
                  <div className="flex items-start gap-3">
                    <span className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--color-surface-elevated)] flex items-center justify-center font-bold text-sm">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="text-left">{choice.text}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </>
      )}

      {/* RECALL MODE */}
      {currentQuestion.type === 'recall' && (
        <>
          {/* Question */}
          <div className="card p-5">
            <p className="text-[var(--color-text-primary)] leading-relaxed">
              {currentQuestion.question.question}
            </p>
            <p className="text-xs text-[var(--color-text-muted)] mt-2">
              {currentQuestion.question.lawReference}
            </p>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {currentQuestion.question.options.map((option, index) => {
              const isSelected = selectedRecallIndex === index;
              const isCorrectAnswer = index === currentQuestion.question.correctIndex;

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
                  onClick={() => handleSelectRecall(index)}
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
                {currentQuestion.question.explanation}
              </p>
            </div>
          )}
        </>
      )}

      {/* Result Feedback */}
      {showResult && (
        <div className={`card p-4 ${(() => {
          if (currentQuestion.type === 'scenario') {
            return selectedChoice?.id === currentQuestion.correctChoice.id ? 'border-[var(--color-success)]' : 'border-[var(--color-error)]';
          } else {
            return selectedRecallIndex === currentQuestion.question.correctIndex ? 'border-[var(--color-success)]' : 'border-[var(--color-error)]';
          }
        })()}`}>
          <div className="flex items-center gap-3">
            {currentQuestion.type === 'scenario' ? (
              selectedChoice?.id === currentQuestion.correctChoice.id ? (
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
                      {currentQuestion.correctChoice.text.substring(0, 50)}...
                    </p>
                  </div>
                </>
              )
            ) : (
              selectedRecallIndex === currentQuestion.question.correctIndex ? (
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
                      {currentQuestion.question.options[currentQuestion.question.correctIndex].substring(0, 50)}...
                    </p>
                  </div>
                </>
              )
            )}
          </div>
        </div>
      )}

      {/* Action Button */}
      {!showResult && (selectedChoice || selectedRecallIndex !== null) && (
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
