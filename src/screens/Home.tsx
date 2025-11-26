import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons } from '@expo/vector-icons';
import TaskItem from '../components/TaskItem';

const TASKS_KEY = 'TASKS';

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export default function HomeScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  // Load tasks from AsyncStorage on app start
  useEffect(() => {
    loadTasks();
  }, []);

  // Save tasks to AsyncStorage whenever they change
  useEffect(() => {
    if (!isLoading) {
      saveTasks();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tasks]);

  const loadTasks = async () => {
    try {
      const savedTasks = await AsyncStorage.getItem(TASKS_KEY);
      if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
      }
    } catch (error) {
      console.error('Error loading tasks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveTasks = async () => {
    try {
      await AsyncStorage.setItem(TASKS_KEY, JSON.stringify(tasks));
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  };

  // Add task
  const addTask = () => {
    if (input.trim() === '') {
      Alert.alert('Error', 'Please enter a task');
      return;
    }

    const newTask: Task = {
      id: Date.now().toString(),
      text: input.trim(),
      completed: false,
    };

    setTasks([newTask, ...tasks]);
    setInput('');
  };

  // Toggle task complete/incomplete
  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  // Delete task
  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header */}
        <View className="px-5 pt-5 pb-2.5">
          <Text className="text-3xl font-bold text-gray-900 mb-1">My Tasks</Text>
          <Text className="text-sm text-gray-500">
            {tasks.length} task{tasks.length !== 1 ? 's' : ''}
            {tasks.filter((t) => t.completed).length > 0 &&
              ` • ${tasks.filter((t) => t.completed).length} completed`}
          </Text>
        </View>

        {/* Input Section */}
        <View className="flex-row px-4 py-4 gap-3 items-center">
          <TextInput
            className="flex-1 bg-white rounded-xl px-4 py-3.5 text-base text-gray-900 border border-gray-200"
            placeholder="Add a new task..."
            placeholderTextColor="#9ca3af"
            value={input}
            onChangeText={setInput}
            onSubmitEditing={addTask}
            returnKeyType="done"
          />
          <TouchableOpacity className="bg-blue-500 rounded-xl w-14 h-14 justify-center items-center" onPress={addTask}>
            <MaterialIcons name="add" size={28} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* Tasks List */}
        <FlatList
          data={tasks}
          renderItem={({ item }) => (
            <TaskItem
              id={item.id}
              text={item.text}
              completed={item.completed}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 20 }}
          ListEmptyComponent={
            <View className="items-center justify-center py-15">
              <MaterialIcons name="check-circle" size={48} color="#d1d5db" />
              <Text className="text-lg font-semibold text-gray-500 mt-4">No tasks yet!</Text>
              <Text className="text-sm text-gray-400 mt-2">Add one to get started</Text>
            </View>
          }
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
