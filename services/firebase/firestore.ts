import { collection, doc, addDoc, updateDoc, deleteDoc, getDocs, getDoc, query, where, orderBy, Timestamp } from 'firebase/firestore';
import { db } from '../../firebase/firebaseConfig';
import { Habit, Task, ProgressEntry } from '../../types';

// Habits
export const createHabit = async (habit: Omit<Habit, 'id' | 'createdAt'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'habits'), {
      ...habit,
      createdAt: Timestamp.fromDate(new Date()),
    });
    return docRef.id;
  } catch (error: any) {
    throw new Error(`Failed to create habit: ${error.message}`);
  }
};

export const getHabits = async (userId: string): Promise<Habit[]> => {
  try {
    const q = query(
      collection(db, 'habits'),
      where('userId', '==', userId),
      where('isActive', '==', true),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt.toDate(),
    })) as Habit[];
  } catch (error: any) {
    throw new Error(`Failed to get habits: ${error.message}`);
  }
};

export const updateHabit = async (habitId: string, updates: Partial<Habit>): Promise<void> => {
  try {
    const habitRef = doc(db, 'habits', habitId);
    await updateDoc(habitRef, updates);
  } catch (error: any) {
    throw new Error(`Failed to update habit: ${error.message}`);
  }
};

export const deleteHabit = async (habitId: string): Promise<void> => {
  try {
    console.log('Attempting to delete habit with ID:', habitId);
    await deleteDoc(doc(db, 'habits', habitId));
    console.log('Habit deleted successfully from database');
  } catch (error: any) {
    console.error('Error deleting habit:', error);
    throw new Error(`Failed to delete habit: ${error.message}`);
  }
};

export const saveHabit = async (habit: Habit): Promise<void> => {
  const { id, createdAt, ...habitData } = habit;
  if (id) {
    await updateHabit(id, habitData);
  } else {
    await createHabit(habitData);
  }
};

// Tasks
export const createTask = async (task: Omit<Task, 'id'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'tasks'), {
      ...task,
      date: Timestamp.fromDate(task.date),
      completedAt: task.completedAt ? Timestamp.fromDate(task.completedAt) : null,
    });
    return docRef.id;
  } catch (error: any) {
    throw new Error(`Failed to create task: ${error.message}`);
  }
};

export const getTasksForDate = async (userId: string, date: Date): Promise<Task[]> => {
  try {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const q = query(
      collection(db, 'tasks'),
      where('userId', '==', userId),
      where('date', '>=', Timestamp.fromDate(startOfDay)),
      where('date', '<=', Timestamp.fromDate(endOfDay)),
      orderBy('date', 'asc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      date: doc.data().date.toDate(),
      completedAt: doc.data().completedAt ? doc.data().completedAt.toDate() : undefined,
    })) as Task[];
  } catch (error: any) {
    throw new Error(`Failed to get tasks: ${error.message}`);
  }
};

export const updateTask = async (taskId: string, updates: Partial<Task>): Promise<void> => {
  try {
    const taskRef = doc(db, 'tasks', taskId);
    const firestoreUpdates: any = { ...updates };
    if (updates.date) {
      firestoreUpdates.date = Timestamp.fromDate(updates.date);
    }
    if (updates.completedAt) {
      firestoreUpdates.completedAt = Timestamp.fromDate(updates.completedAt);
    }
    await updateDoc(taskRef, firestoreUpdates);
  } catch (error: any) {
    throw new Error(`Failed to update task: ${error.message}`);
  }
};

// Progress
export const createProgressEntry = async (progress: Omit<ProgressEntry, 'id'>): Promise<string> => {
  try {
    const docRef = await addDoc(collection(db, 'progress'), {
      ...progress,
      date: Timestamp.fromDate(progress.date),
    });
    return docRef.id;
  } catch (error: any) {
    throw new Error(`Failed to create progress entry: ${error.message}`);
  }
};

export const getProgressEntries = async (userId: string, habitId?: string, limit: number = 30): Promise<ProgressEntry[]> => {
  try {
    let q = query(
      collection(db, 'progress'),
      where('userId', '==', userId),
      orderBy('date', 'desc')
    );

    if (habitId) {
      q = query(q, where('habitId', '==', habitId));
    }

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.slice(0, limit).map(doc => ({
      id: doc.id,
      ...doc.data(),
      date: doc.data().date.toDate(),
    })) as ProgressEntry[];
  } catch (error: any) {
    throw new Error(`Failed to get progress entries: ${error.message}`);
  }
};
