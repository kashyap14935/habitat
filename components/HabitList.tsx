import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { Habit } from '../types';

interface HabitListProps {
  habits: Habit[];
  onEdit: (habit: Habit) => void;
  onDelete: (habitId: string) => void;
  onToggle: (habit: Habit) => void;
}

export const HabitList: React.FC<HabitListProps> = ({
  habits,
  onEdit,
  onDelete,
  onToggle,
}) => {
  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      fitness: '#4CAF50',
      learning: '#2196F3',
      mindfulness: '#9C27B0',
      health: '#FF9800',
      productivity: '#607D8B',
      social: '#E91E63',
      creativity: '#FF5722',
      custom: '#795548',
    };
    return colors[category] || colors.custom;
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return '#4CAF50';
      case 'medium':
        return '#FF9800';
      case 'hard':
        return '#F44336';
      default:
        return '#2196F3';
    }
  };

  return (
    <View style={styles.container}>
      {habits.map(habit => (
        <View key={habit.id} style={styles.habitCard}>
          <View style={styles.habitHeader}>
            <View style={styles.habitInfo}>
              <Text style={styles.habitName}>{habit.name}</Text>
              <View style={styles.tags}>
                <View
                  style={[
                    styles.categoryTag,
                    { backgroundColor: getCategoryColor(habit.category) }
                  ]}
                >
                  <Text style={styles.categoryText}>
                    {habit.category.toUpperCase()}
                  </Text>
                </View>
                <View
                  style={[
                    styles.difficultyTag,
                    { backgroundColor: getDifficultyColor(habit.difficulty) }
                  ]}
                >
                  <Text style={styles.difficultyText}>
                    {habit.difficulty.toUpperCase()}
                  </Text>
                </View>
              </View>
            </View>
            <Switch
              value={habit.isActive}
              onValueChange={() => onToggle(habit)}
              trackColor={{ false: '#767577', true: '#4CAF50' }}
              thumbColor={habit.isActive ? '#fff' : '#f4f3f4'}
            />
          </View>

          <Text style={styles.habitDescription}>{habit.description}</Text>

          <View style={styles.habitStats}>
            <Text style={styles.statsText}>
              {habit.targetDays} days/week
            </Text>
            <Text style={styles.statsText}>
              Started {habit.createdAt.toLocaleDateString()}
            </Text>
          </View>

          <View style={styles.actions}>
            <TouchableOpacity
              style={styles.editButton}
              onPress={() => onEdit(habit)}
            >
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => onDelete(habit.id)}
            >
              <Text style={styles.deleteButtonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingBottom: 20,
  },
  habitCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  habitHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  habitInfo: {
    flex: 1,
    marginRight: 12,
  },
  habitName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  tags: {
    flexDirection: 'row',
    gap: 8,
  },
  categoryTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  difficultyTag: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  difficultyText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  habitDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
    marginBottom: 12,
  },
  habitStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  statsText: {
    fontSize: 12,
    color: '#888',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 12,
  },
  editButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  editButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
  deleteButton: {
    backgroundColor: '#F44336',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
  },
  deleteButtonText: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
  },
});
