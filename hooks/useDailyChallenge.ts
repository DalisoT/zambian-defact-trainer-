'use client';

import { useState, useEffect, useCallback } from 'react';
import { scenarios } from '@/lib/scenarios';

const DAILY_CHALLENGE_KEY = 'zambia-defence-daily';
const DAILY_BONUS_XP = 75;

interface DailyChallenge {
  date: string;
  scenarioId: string;
  completed: boolean;
  bonusXpEarned: boolean;
}

export function useDailyChallenge() {
  const [dailyChallenge, setDailyChallenge] = useState<DailyChallenge | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Get today's date string (YYYY-MM-DD in local timezone)
  const getTodayString = useCallback(() => {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  }, []);

  // Generate deterministic scenario for a given date
  const getScenarioForDate = useCallback((dateStr: string) => {
    // Create a simple hash from the date string
    const hash = dateStr.split('').reduce((acc, char, index) => {
      return acc + char.charCodeAt(0) * (index + 1);
    }, 0);

    const index = hash % scenarios.length;
    return scenarios[index];
  }, []);

  // Initialize daily challenge
  useEffect(() => {
    const today = getTodayString();
    const stored = localStorage.getItem(DAILY_CHALLENGE_KEY);

    if (stored) {
      const parsed: DailyChallenge = JSON.parse(stored);

      // If stored date matches today, use it
      if (parsed.date === today) {
        setDailyChallenge(parsed);
      } else {
        // New day, generate new challenge
        const newChallenge: DailyChallenge = {
          date: today,
          scenarioId: getScenarioForDate(today).id,
          completed: false,
          bonusXpEarned: false,
        };
        localStorage.setItem(DAILY_CHALLENGE_KEY, JSON.stringify(newChallenge));
        setDailyChallenge(newChallenge);
      }
    } else {
      // First time, create challenge
      const newChallenge: DailyChallenge = {
        date: today,
        scenarioId: getScenarioForDate(today).id,
        completed: false,
        bonusXpEarned: false,
      };
      localStorage.setItem(DAILY_CHALLENGE_KEY, JSON.stringify(newChallenge));
      setDailyChallenge(newChallenge);
    }

    setIsLoading(false);
  }, [getTodayString, getScenarioForDate]);

  // Mark challenge as completed with bonus
  const completeWithBonus = useCallback(() => {
    if (!dailyChallenge || dailyChallenge.completed) return;

    const updated: DailyChallenge = {
      ...dailyChallenge,
      completed: true,
      bonusXpEarned: true,
    };

    localStorage.setItem(DAILY_CHALLENGE_KEY, JSON.stringify(updated));
    setDailyChallenge(updated);
  }, [dailyChallenge]);

  // Mark as completed without bonus (already earned XP elsewhere)
  const completeWithoutBonus = useCallback(() => {
    if (!dailyChallenge) return;

    const updated: DailyChallenge = {
      ...dailyChallenge,
      completed: true,
      bonusXpEarned: false,
    };

    localStorage.setItem(DAILY_CHALLENGE_KEY, JSON.stringify(updated));
    setDailyChallenge(updated);
  }, [dailyChallenge]);

  // Get the scenario for today's challenge
  const todaysScenario = dailyChallenge
    ? scenarios.find(s => s.id === dailyChallenge.scenarioId)
    : null;

  return {
    dailyChallenge,
    todaysScenario,
    isLoading,
    completeWithBonus,
    completeWithoutBonus,
    bonusXp: DAILY_BONUS_XP,
    canEarnBonus: dailyChallenge && !dailyChallenge.completed,
  };
}
