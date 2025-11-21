import { ProgressEntry } from '../types';

export const calculateStreak = (progressEntries: ProgressEntry[], habitId?: string): number => {
  if (progressEntries.length === 0) return 0;

  // Filter entries for specific habit if provided
  const relevantEntries = habitId
    ? progressEntries.filter(entry => entry.habitId === habitId)
    : progressEntries;

  if (relevantEntries.length === 0) return 0;

  // Sort by date descending (most recent first)
  const sortedEntries = relevantEntries.sort((a, b) => b.date.getTime() - a.date.getTime());

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Check if there's progress for today
  const todayEntry = sortedEntries.find(entry => {
    const entryDate = new Date(entry.date);
    entryDate.setHours(0, 0, 0, 0);
    return entryDate.getTime() === today.getTime();
  });

  if (!todayEntry || todayEntry.tasksCompleted === 0) {
    return 0; // No streak if no progress today
  }

  streak = 1; // Start with today

  // Check consecutive days backwards
  for (let i = 1; i < sortedEntries.length; i++) {
    const currentEntry = sortedEntries[i - 1];
    const previousEntry = sortedEntries[i];

    const currentDate = new Date(currentEntry.date);
    currentDate.setHours(0, 0, 0, 0);
    const previousDate = new Date(previousEntry.date);
    previousDate.setHours(0, 0, 0, 0);

    // Check if dates are consecutive and previous entry has progress
    const daysDiff = (currentDate.getTime() - previousDate.getTime()) / (1000 * 60 * 60 * 24);

    if (daysDiff === 1 && previousEntry.tasksCompleted > 0) {
      streak++;
    } else {
      break; // Streak broken
    }
  }

  return streak;
};

export const getStreakData = (progressEntries: ProgressEntry[], habitId?: string, days: number = 30) => {
  const streaks: { date: Date; hasProgress: boolean }[] = [];
  const today = new Date();

  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    const relevantEntries = habitId
      ? progressEntries.filter(entry => entry.habitId === habitId)
      : progressEntries;

    const entryForDate = relevantEntries.find(entry => {
      const entryDate = new Date(entry.date);
      return entryDate.toDateString() === date.toDateString();
    });

    streaks.push({
      date,
      hasProgress: entryForDate ? entryForDate.tasksCompleted > 0 : false,
    });
  }

  return streaks.reverse(); // Return in chronological order
};

export const getCompletionRate = (progressEntries: ProgressEntry[], habitId?: string, days: number = 30): number => {
  const relevantEntries = habitId
    ? progressEntries.filter(entry => entry.habitId === habitId)
    : progressEntries;

  if (relevantEntries.length === 0) return 0;

  const recentEntries = relevantEntries
    .filter(entry => {
      const daysSince = (new Date().getTime() - entry.date.getTime()) / (1000 * 60 * 60 * 24);
      return daysSince <= days;
    });

  if (recentEntries.length === 0) return 0;

  const completedDays = recentEntries.filter(entry => entry.tasksCompleted > 0).length;
  return Math.round((completedDays / recentEntries.length) * 100);
};
