export interface User {
  id: string;
  email: string;
  displayName?: string;
  createdAt: Date;
}

export interface Habit {
  id: string;
  userId: string;
  name: string;
  description: string;
  category: HabitCategory;
  difficulty: 'easy' | 'medium' | 'hard';
  targetDays: number; // days per week
  createdAt: Date;
  isActive: boolean;
}

export interface Task {
  id: string;
  habitId: string;
  userId: string;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  date: Date;
  isCompleted: boolean;
  completedAt?: Date;
}

export interface ProgressEntry {
  id: string;
  userId: string;
  habitId: string;
  date: Date;
  tasksCompleted: number;
  totalTasks: number;
  streak: number;
}

export type HabitCategory =
  | 'fitness'
  | 'learning'
  | 'mindfulness'
  | 'health'
  | 'productivity'
  | 'social'
  | 'creativity'
  | 'custom';

export interface NotificationSettings {
  enabled: boolean;
  time: string; // HH:MM format
  days: number[]; // 0-6, Sunday to Saturday
}
