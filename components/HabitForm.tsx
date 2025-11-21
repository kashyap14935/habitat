import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Habit, HabitCategory } from '../types';

interface HabitFormProps {
  habit?: Habit | null;
  onSubmit: (habit: Omit<Habit, 'id' | 'userId' | 'createdAt'>) => void;
  onCancel: () => void;
}

const CATEGORIES: { label: string; value: HabitCategory }[] = [
  { label: 'Fitness', value: 'fitness' },
  { label: 'Learning', value: 'learning' },
  { label: 'Mindfulness', value: 'mindfulness' },
  { label: 'Health', value: 'health' },
  { label: 'Productivity', value: 'productivity' },
  { label: 'Social', value: 'social' },
  { label: 'Creativity', value: 'creativity' },
  { label: 'Custom', value: 'custom' },
];

const DIFFICULTIES = [
  { label: 'Easy', value: 'easy' },
  { label: 'Medium', value: 'medium' },
  { label: 'Hard', value: 'hard' },
];

export const HabitForm: React.FC<HabitFormProps> = ({ habit, onSubmit, onCancel }) => {
  const [name, setName] = useState(habit?.name || '');
  const [description, setDescription] = useState(habit?.description || '');
  const [category, setCategory] = useState<HabitCategory>(habit?.category || 'fitness');
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>(habit?.difficulty || 'medium');
  const [targetDays, setTargetDays] = useState(habit?.targetDays?.toString() || '3');

  const handleSubmit = () => {
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter a habit name');
      return;
    }

    if (!description.trim()) {
      Alert.alert('Error', 'Please enter a habit description');
      return;
    }

    const targetDaysNum = parseInt(targetDays);
    if (isNaN(targetDaysNum) || targetDaysNum < 1 || targetDaysNum > 7) {
      Alert.alert('Error', 'Please enter a valid number of days (1-7)');
      return;
    }

    onSubmit({
      name: name.trim(),
      description: description.trim(),
      category,
      difficulty,
      targetDays: targetDaysNum,
      isActive: habit?.isActive ?? true,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          {habit ? 'Edit Habit' : 'Create New Habit'}
        </Text>
      </View>

      <ScrollView style={styles.form} showsVerticalScrollIndicator={false}>
        <View style={styles.field}>
          <Text style={styles.label}>Habit Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="e.g., Morning Exercise"
            maxLength={50}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            value={description}
            onChangeText={setDescription}
            placeholder="Describe your habit and why you want to build it"
            multiline
            numberOfLines={3}
            maxLength={200}
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Category</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={category}
              onValueChange={(value: HabitCategory) => setCategory(value)}
              style={styles.picker}
            >
              {CATEGORIES.map(cat => (
                <Picker.Item key={cat.value} label={cat.label} value={cat.value} />
              ))}
            </Picker>
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Difficulty</Text>
          <View style={styles.pickerContainer}>
            <Picker
              selectedValue={difficulty}
              onValueChange={(value: 'easy' | 'medium' | 'hard') => setDifficulty(value)}
              style={styles.picker}
            >
              {DIFFICULTIES.map(diff => (
                <Picker.Item key={diff.value} label={diff.label} value={diff.value} />
              ))}
            </Picker>
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.label}>Target Days per Week</Text>
          <TextInput
            style={styles.input}
            value={targetDays}
            onChangeText={setTargetDays}
            placeholder="3"
            keyboardType="numeric"
            maxLength={1}
          />
          <Text style={styles.helperText}>
            How many days per week do you want to practice this habit?
          </Text>
        </View>
      </ScrollView>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={onCancel}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
        >
          <Text style={styles.submitButtonText}>
            {habit ? 'Update Habit' : 'Create Habit'}
          </Text>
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
    textAlign: 'center',
  },
  form: {
    flex: 1,
    padding: 20,
  },
  field: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: 'white',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    backgroundColor: 'white',
    overflow: 'hidden',
  },
  picker: {
    height: 50,
  },
  helperText: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  actions: {
    flexDirection: 'row',
    padding: 20,
    paddingBottom: 40,
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#6c757d',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  submitButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
