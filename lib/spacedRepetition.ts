import { addDays, format, isAfter, isBefore, parseISO } from 'date-fns';

const REVIEW_KEY = 'zambia-defence-review-queue';

export interface ReviewItem {
  scenarioId: string;
  easeFactor: number; // starts at 2.5, min 1.3
  interval: number; // days until next review
  nextReviewDate: string; // ISO date string
  repetitions: number; // successful repetitions in a row
  lastAttemptDate: string;
  lastResult: 'correct' | 'incorrect' | null;
}

export interface ReviewStats {
  totalReviews: number;
  dueToday: number;
  dueTomorrow: number;
  mastered: number; // interval > 21 days
  learning: number; // interval 1-21 days
  newItems: number; // repetitions = 0
}

// Initialize or get review queue
export function getReviewQueue(): ReviewItem[] {
  try {
    const stored = localStorage.getItem(REVIEW_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {}
  return [];
}

// Save review queue
function saveReviewQueue(queue: ReviewItem[]): void {
  localStorage.setItem(REVIEW_KEY, JSON.stringify(queue));
}

// Add scenario to review queue
export function addToReviewQueue(scenarioId: string): void {
  const queue = getReviewQueue();

  // Check if already in queue
  if (queue.some(item => item.scenarioId === scenarioId)) {
    return;
  }

  const newItem: ReviewItem = {
    scenarioId,
    easeFactor: 2.5,
    interval: 1, // First review in 1 day
    nextReviewDate: format(addDays(new Date(), 1), 'yyyy-MM-dd'),
    repetitions: 0,
    lastAttemptDate: new Date().toISOString(),
    lastResult: null,
  };

  queue.push(newItem);
  saveReviewQueue(queue);
}

// Remove scenario from review queue (mastered or completed correctly multiple times)
export function removeFromReviewQueue(scenarioId: string): void {
  const queue = getReviewQueue();
  const filtered = queue.filter(item => item.scenarioId !== scenarioId);
  saveReviewQueue(filtered);
}

// Record scenario result for spaced repetition (SM-2 algorithm variant)
export function recordScenarioResult(
  scenarioId: string,
  wasCorrect: boolean,
  wasFirstAttempt: boolean = false
): { nextReviewDate: string; interval: number; isMastered: boolean } {
  const queue = getReviewQueue();
  const itemIndex = queue.findIndex(item => item.scenarioId === scenarioId);

  if (itemIndex === -1) {
    // Not in queue - add it
    if (!wasCorrect) {
      // Failed scenario - add to queue for review
      addToReviewQueue(scenarioId);
      return {
        nextReviewDate: format(addDays(new Date(), 3), 'yyyy-MM-dd'),
        interval: 3,
        isMastered: false,
      };
    }
    // Correct and not in queue - no review needed
    return { nextReviewDate: '', interval: 0, isMastered: false };
  }

  const item = queue[itemIndex];
  const today = new Date();

  if (wasCorrect) {
    // Correct answer - increase interval
    if (item.repetitions === 0) {
      item.interval = 1;
    } else if (item.repetitions === 1) {
      item.interval = 6;
    } else {
      item.interval = Math.round(item.interval * item.easeFactor);
    }

    item.repetitions += 1;
    item.easeFactor = Math.max(1.3, item.easeFactor + 0.1); // Increase ease
    item.lastResult = 'correct';

    // Check if mastered (interval > 21 days)
    const isMastered = item.interval > 21;
    if (isMastered) {
      // Remove from queue if mastered
      queue.splice(itemIndex, 1);
      saveReviewQueue(queue);
      return { nextReviewDate: '', interval: item.interval, isMastered: true };
    }
  } else {
    // Wrong answer - reset
    item.interval = 1;
    item.repetitions = 0;
    item.easeFactor = Math.max(1.3, item.easeFactor - 0.2); // Decrease ease
    item.lastResult = 'incorrect';

    // Make sure it's back in the queue for review
    if (!queue.some(q => q.scenarioId === scenarioId)) {
      queue.push(item);
    }
  }

  item.lastAttemptDate = today.toISOString();
  item.nextReviewDate = format(addDays(today, item.interval), 'yyyy-MM-dd');

  queue[itemIndex] = item;
  saveReviewQueue(queue);

  return { nextReviewDate: item.nextReviewDate, interval: item.interval, isMastered: false };
}

// Get scenarios due for review today
export function getScenariosDueToday(): ReviewItem[] {
  const queue = getReviewQueue();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return queue.filter(item => {
    const reviewDate = parseISO(item.nextReviewDate);
    reviewDate.setHours(0, 0, 0, 0);
    return isBefore(reviewDate, today) || reviewDate.getTime() === today.getTime();
  }).sort((a, b) => {
    // Failed items first (lower repetitions = higher priority)
    if (a.repetitions !== b.repetitions) {
      return a.repetitions - b.repetitions;
    }
    // Then by ease factor (harder items first)
    return a.easeFactor - b.easeFactor;
  });
}

// Get review statistics
export function getReviewStats(): ReviewStats {
  const queue = getReviewQueue();
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueToday = queue.filter(item => {
    const reviewDate = parseISO(item.nextReviewDate);
    reviewDate.setHours(0, 0, 0, 0);
    return isBefore(reviewDate, today) || reviewDate.getTime() === today.getTime();
  }).length;

  const tomorrow = addDays(today, 1);
  const dueTomorrow = queue.filter(item => {
    const reviewDate = parseISO(item.nextReviewDate);
    reviewDate.setHours(0, 0, 0, 0);
    return reviewDate.getTime() === tomorrow.getTime();
  }).length;

  const mastered = queue.filter(item => item.interval > 21).length;
  const learning = queue.filter(item => item.interval > 0 && item.interval <= 21).length;
  const newItems = queue.filter(item => item.repetitions === 0).length;

  return {
    totalReviews: queue.length,
    dueToday,
    dueTomorrow,
    mastered,
    learning,
    newItems,
  };
}

// Clear all review data
export function clearReviewQueue(): void {
  localStorage.removeItem(REVIEW_KEY);
}

// Force immediate review of a scenario (for the "Review" button)
export function scheduleImmediateReview(scenarioId: string): void {
  const queue = getReviewQueue();
  const itemIndex = queue.findIndex(item => item.scenarioId === scenarioId);

  if (itemIndex !== -1) {
    queue[itemIndex].nextReviewDate = format(new Date(), 'yyyy-MM-dd');
    saveReviewQueue(queue);
  } else {
    addToReviewQueue(scenarioId);
    // Immediately make it due
    const queue2 = getReviewQueue();
    const newIndex = queue2.findIndex(item => item.scenarioId === scenarioId);
    if (newIndex !== -1) {
      queue2[newIndex].nextReviewDate = format(new Date(), 'yyyy-MM-dd');
      saveReviewQueue(queue2);
    }
  }
}
