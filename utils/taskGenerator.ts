import { Habit, Task } from '../types';

const TASK_TEMPLATES = {
  fitness: {
    easy: [
      'Take a 10-minute walk',
      'Do 5 push-ups',
      'Stretch for 5 minutes',
      'Drink a glass of water',
    ],
    medium: [
      'Go for a 20-minute jog',
      'Do a 15-minute workout',
      'Practice yoga for 10 minutes',
      'Climb stairs for 10 minutes',
    ],
    hard: [
      'Run for 30 minutes',
      'Complete a full workout routine',
      'Try a new exercise class',
      'Set a new personal record',
    ],
  },
  learning: {
    easy: [
      'Read 5 pages of a book',
      'Watch a 10-minute educational video',
      'Learn 3 new words',
      'Practice a skill for 10 minutes',
    ],
    medium: [
      'Read a chapter of a book',
      'Complete an online course module',
      'Write a summary of what you learned',
      'Teach someone what you learned today',
    ],
    hard: [
      'Read an entire book chapter',
      'Complete a full online course lesson',
      'Write a 500-word essay',
      'Create a presentation on a topic',
    ],
  },
  mindfulness: {
    easy: [
      'Meditate for 5 minutes',
      'Practice deep breathing',
      'Write down 3 things you\'re grateful for',
      'Take a mindful walk',
    ],
    medium: [
      'Meditate for 15 minutes',
      'Journal about your day',
      'Practice mindfulness in daily activities',
      'Do a body scan meditation',
    ],
    hard: [
      'Meditate for 30 minutes',
      'Complete a mindfulness retreat',
      'Practice loving-kindness meditation',
      'Keep a detailed gratitude journal',
    ],
  },
  health: {
    easy: [
      'Eat a healthy meal',
      'Drink 8 glasses of water',
      'Get 7 hours of sleep',
      'Take vitamins/supplements',
    ],
    medium: [
      'Prepare a nutritious meal',
      'Track your food intake',
      'Go to bed early',
      'Do a health check-up',
    ],
    hard: [
      'Follow a strict diet plan',
      'Complete a 7-day health challenge',
      'Get professional medical advice',
      'Implement a comprehensive wellness routine',
    ],
  },
  productivity: {
    easy: [
      'Organize your workspace',
      'Make a to-do list',
      'Review your goals',
      'Eliminate one distraction',
    ],
    medium: [
      'Complete your most important task',
      'Plan your week ahead',
      'Learn a productivity technique',
      'Automate a repetitive task',
    ],
    hard: [
      'Complete all daily tasks',
      'Work on a long-term project',
      'Mentor someone in productivity',
      'Optimize your entire workflow',
    ],
  },
  social: {
    easy: [
      'Call a friend or family member',
      'Send a message to someone you care about',
      'Compliment someone',
      'Help someone with a small task',
    ],
    medium: [
      'Meet up with a friend',
      'Join a social group or club',
      'Volunteer for a cause',
      'Network with someone new',
    ],
    hard: [
      'Organize a social event',
      'Reconnect with an old friend',
      'Lead a group activity',
      'Make a significant social impact',
    ],
  },
  creativity: {
    easy: [
      'Draw or sketch something',
      'Write a short poem',
      'Try a new recipe',
      'Rearrange your room',
    ],
    medium: [
      'Create a piece of art',
      'Write a short story',
      'Learn a new craft',
      'Design something new',
    ],
    hard: [
      'Complete a creative project',
      'Exhibit your work',
      'Teach a creative skill',
      'Innovate in your field',
    ],
  },
  custom: {
    easy: ['Complete your custom easy task'],
    medium: ['Complete your custom medium task'],
    hard: ['Complete your custom hard task'],
  },
};

export const generateDailyTasks = (habits: Habit[], date: Date): Task[] => {
  const tasks: Task[] = [];

  habits.forEach(habit => {
    if (!habit.isActive) return;

    // Check if we should assign a task today based on target days
    const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday
    const shouldAssignToday = habit.targetDays > Math.floor(Math.random() * 7);

    if (shouldAssignToday) {
      const templates = TASK_TEMPLATES[habit.category] || TASK_TEMPLATES.custom;
      const difficultyTemplates = templates[habit.difficulty] || templates.medium;

      // Select a random task from the appropriate templates
      const randomTask = difficultyTemplates[Math.floor(Math.random() * difficultyTemplates.length)];

      const task: Omit<Task, 'id'> = {
        habitId: habit.id,
        userId: habit.userId,
        title: randomTask,
        description: `Daily task for your ${habit.name} habit`,
        difficulty: habit.difficulty,
        date: new Date(date),
        isCompleted: false,
      };

      tasks.push(task as Task);
    }
  });

  return tasks;
};

export const getTaskSuggestions = (habit: Habit): string[] => {
  const templates = TASK_TEMPLATES[habit.category] || TASK_TEMPLATES.custom;
  return [
    ...templates.easy,
    ...templates.medium,
    ...templates.hard,
  ];
};
