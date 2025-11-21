import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { Habit, User, HabitCategory } from '../types';
import { getHabits, createHabit, updateHabit, deleteHabit } from '../services/firebase/firestore';
import { HabitList, HabitForm } from '../components';

type RootStackParamList = {
  Login: undefined;
  Signup: undefined;
  Home: undefined;
  Habits: undefined;
  Progress: undefined;
};

type HabitsScreenNavigationProp = NativeStackNavigationProp<RootStackParamList, 'Habits'>;

interface HabitsProps {
  user: User;
}

export const Habits: React.FC<HabitsProps> = ({ user }) => {
  const navigation = useNavigation<HabitsScreenNavigationProp>();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingHabit, setEditingHabit] = useState<Habit | null>(null);

  const loadHabits = async () => {
    try {
      setLoading(true);
      const userHabits = await getHabits(user.id);
      setHabits(userHabits);
    } catch (error) {
      console.error('Error loading habits:', error);
      Alert.alert('Error', 'Failed to load habits');
    } finally {
      setLoading(false);
    }
  };

  useFocusEffect(
    React.useCallback(() => {
      loadHabits();
    }, [user.id])
  );

  const handleCreateHabit = async (habitData: Omit<Habit, 'id' | 'userId' | 'createdAt' | 'isActive'>) => {
    try {
      const habitId = await createHabit({
        ...habitData,
        userId: user.id,
        isActive: true,
      });

      const newHabit: Habit = {
        id: habitId,
        ...habitData,
        userId: user.id,
        createdAt: new Date(),
        isActive: true,
      };

      setHabits(prev => [...prev, newHabit]);
      setShowForm(false);
      Alert.alert('Success', 'Habit created successfully!');
    } catch (error) {
      console.error('Error creating habit:', error);
      Alert.alert('Error', 'Failed to create habit');
    }
  };

  const handleUpdateHabit = async (habitData: Omit<Habit, 'id' | 'userId' | 'createdAt'>) => {
    if (!editingHabit) return;

    try {
      await updateHabit(editingHabit.id, habitData);

      setHabits(prev =>
        prev.map(habit =>
          habit.id === editingHabit.id
            ? { ...habit, ...habitData }
            : habit
        )
      );

      setEditingHabit(null);
      setShowForm(false);
      Alert.alert('Success', 'Habit updated successfully!');
    } catch (error) {
      console.error('Error updating habit:', error);
      Alert.alert('Error', 'Failed to update habit');
    }
  };

  const handleDeleteHabit = async (habitId: string) => {
    console.log('handleDeleteHabit called with habitId:', habitId);
    console.log('About to show Alert');
    Alert.alert(
      'Delete Habit',
      'Are you sure you want to delete this habit? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            console.log('Delete button pressed, calling performDelete');
            performDelete(habitId);
          },
        },
      ]
    );
  };

  const performDelete = async (habitId: string) => {
    console.log('performDelete called with habitId:', habitId);
    try {
      await deleteHabit(habitId);
      setHabits(prev => prev.filter(habit => habit.id !== habitId));
      Alert.alert('Success', 'Habit deleted successfully!');
    } catch (error) {
      console.error('Error deleting habit:', error);
      Alert.alert('Error', 'Failed to delete habit');
    }
  };

  const handleEditHabit = (habit: Habit) => {
    setEditingHabit(habit);
    setShowForm(true);
  };

  const handleToggleHabit = async (habit: Habit) => {
    try {
      await updateHabit(habit.id, { isActive: !habit.isActive });
      setHabits(prev =>
        prev.map(h =>
          h.id === habit.id
            ? { ...h, isActive: !h.isActive }
            : h
        )
      );
    } catch (error) {
      console.error('Error toggling habit:', error);
      Alert.alert('Error', 'Failed to update habit');
    }
  };

  if (showForm) {
    return (
      <HabitForm
        habit={editingHabit}
        onSubmit={editingHabit ? handleUpdateHabit : handleCreateHabit}
        onCancel={() => {
          setShowForm(false);
          setEditingHabit(null);
        }}
      />
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Habits</Text>
        <TouchableOpacity
          style={styles.addButton}
          onPress={() => setShowForm(true)}
        >
          <Text style={styles.addButtonText}>+ Add Habit</Text>
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {loading ? (
          <Text style={styles.loadingText}>Loading habits...</Text>
        ) : habits.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No habits yet</Text>
            <Text style={styles.emptySubtitle}>
              Create your first habit to start building better routines
            </Text>
            <TouchableOpacity
              style={styles.getStartedButton}
              onPress={() => setShowForm(true)}
            >
              <Text style={styles.getStartedButtonText}>Get Started</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <HabitList
            habits={habits}
            onEdit={handleEditHabit}
            onDelete={handleDeleteHabit}
            onToggle={handleToggleHabit}
          />
        )}
      </ScrollView>

      <View style={styles.bottomNav}>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.navButtonText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.navButton}
          onPress={() => navigation.navigate('Progress')}
        >
          <Text style={styles.navButtonText}>Progress</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 20,
    paddingTop: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  addButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  addButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  loadingText: {
    textAlign: 'center',
    fontSize: 16,
    color: '#666',
    marginTop: 40,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 24,
  },
  getStartedButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  getStartedButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 16,
    paddingBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
  },
  navButton: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 8,
  },
  navButtonText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
});
