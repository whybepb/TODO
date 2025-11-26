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
  useColorScheme,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { MaterialIcons } from '@expo/vector-icons';
import TaskItem from '../components/TaskItem';

const TASKS_KEY = 'TASKS';
const THEME_KEY = 'THEME';

interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export default function HomeScreen() {
  const systemTheme = useColorScheme();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(systemTheme === 'dark');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');

  // Load tasks from AsyncStorage on app start
  useEffect(() => {
    loadTasks();
    loadTheme();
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

  const loadTheme = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem(THEME_KEY);
      if (savedTheme !== null) {
        setDarkMode(savedTheme === 'dark');
      }
    } catch (error) {
      console.error('Error loading theme:', error);
    }
  };

  const saveTheme = async (isDark: boolean) => {
    try {
      await AsyncStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch (error) {
      console.error('Error saving theme:', error);
    }
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    saveTheme(!darkMode);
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

  // Start editing task
  const startEdit = (id: string, text: string) => {
    setEditingId(id);
    setEditingText(text);
  };

  // Save edited task
  const saveEdit = (id: string) => {
    if (editingText.trim() === '') {
      Alert.alert('Error', 'Task cannot be empty');
      return;
    }

    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, text: editingText.trim() } : task
      )
    );
    setEditingId(null);
    setEditingText('');
  };

  // Delete task
  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  // Clear all tasks
  const clearAllTasks = () => {
    Alert.alert(
      'Clear All Tasks',
      'Are you sure you want to delete all tasks? This action cannot be undone.',
      [
        { text: 'Cancel', onPress: () => {}, style: 'cancel' },
        {
          text: 'Delete All',
          onPress: () => setTasks([]),
          style: 'destructive',
        },
      ]
    );
  };

  const bgColor = darkMode ? 'bg-gray-900' : 'bg-gray-50';
  const textColor = darkMode ? 'text-white' : 'text-gray-900';
  const secondaryTextColor = darkMode ? 'text-gray-400' : 'text-gray-500';
  const inputBgColor = darkMode ? 'bg-gray-800' : 'bg-white';
  const inputBorderColor = darkMode ? 'border-gray-700' : 'border-gray-200';

  return (
    <SafeAreaView className={`flex-1 ${bgColor}`}>
      <KeyboardAvoidingView
        className="flex-1"
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        {/* Header with Gradient Background */}
        <View className={`${bgColor} px-5 pt-6 pb-4 border-b ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
          <View className="flex-row justify-between items-start mb-4">
            <View className="flex-1">
              <Text className={`text-4xl font-bold ${textColor} mb-1`}>My Tasks</Text>
              <View className="flex-row items-center gap-2">
                <Text className={`text-sm font-medium ${secondaryTextColor}`}>
                  {tasks.length} task{tasks.length !== 1 ? 's' : ''}
                </Text>
                {tasks.filter((t) => t.completed).length > 0 && (
                  <>
                    <Text className={secondaryTextColor}>•</Text>
                    <View className="flex-row items-center gap-1">
                      <MaterialIcons name="check-circle" size={16} color="#10b981" />
                      <Text className={`text-sm font-medium text-emerald-500`}>
                        {tasks.filter((t) => t.completed).length} done
                      </Text>
                    </View>
                  </>
                )}
              </View>
            </View>
            <View className="flex-row gap-2">
              {/* Dark Mode Toggle */}
              <TouchableOpacity
                onPress={toggleTheme}
                className={`p-2.5 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}
              >
                <MaterialIcons
                  name={darkMode ? 'light-mode' : 'dark-mode'}
                  size={22}
                  color={darkMode ? '#fbbf24' : '#64748b'}
                />
              </TouchableOpacity>
              {/* Clear All Button */}
              {tasks.length > 0 && (
                <TouchableOpacity
                  onPress={clearAllTasks}
                  className="p-2.5 rounded-lg bg-red-500 shadow-lg"
                >
                  <MaterialIcons name="delete-sweep" size={22} color="#fff" />
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        {/* Input Section */}
        <View className={`px-5 py-5 ${bgColor} border-b ${darkMode ? 'border-gray-700' : 'border-gray-100'}`}>
          <View className="flex-row px-4 py-3.5 gap-3 items-center bg-gradient-to-r rounded-2xl" style={{
            backgroundColor: darkMode ? '#1e293b' : '#f8fafc',
            borderWidth: 1.5,
            borderColor: darkMode ? '#334155' : '#e2e8f0',
          }}>
            <TextInput
              className={`flex-1 text-base ${textColor}`}
              placeholder="Add a new task..."
              placeholderTextColor={darkMode ? '#94a3b8' : '#cbd5e1'}
              value={input}
              onChangeText={setInput}
              onSubmitEditing={addTask}
              returnKeyType="done"
            />
            <TouchableOpacity 
              className="bg-blue-500 rounded-xl w-14 h-14 justify-center items-center shadow-lg active:opacity-90" 
              onPress={addTask}
            >
              <MaterialIcons name="add" size={28} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Tasks List */}
        <FlatList
          data={tasks}
          renderItem={({ item }) => (
            editingId === item.id ? (
              <View className={`flex-row items-center gap-2 mx-5 my-2 p-4 rounded-xl ${inputBgColor} border ${inputBorderColor} shadow-sm`}>
                <TextInput
                  className={`flex-1 text-base font-medium ${textColor}`}
                  value={editingText}
                  onChangeText={setEditingText}
                  placeholder="Edit task..."
                  placeholderTextColor={darkMode ? '#94a3b8' : '#cbd5e1'}
                  autoFocus
                />
                <TouchableOpacity onPress={() => saveEdit(item.id)} className="p-2 bg-emerald-500 rounded-lg">
                  <MaterialIcons name="check" size={20} color="#fff" />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => setEditingId(null)} className="p-2 bg-gray-500 rounded-lg">
                  <MaterialIcons name="close" size={20} color="#fff" />
                </TouchableOpacity>
              </View>
            ) : (
              <TaskItem
                id={item.id}
                text={item.text}
                completed={item.completed}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={() => startEdit(item.id, item.text)}
                darkMode={darkMode}
              />
            )
          )}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 16 }}
          scrollIndicatorInsets={{ right: 1 }}
          ListEmptyComponent={
            <View className="items-center justify-center py-20">
              <View className={`w-20 h-20 rounded-full ${darkMode ? 'bg-gray-800' : 'bg-gray-100'} items-center justify-center mb-4`}>
                <MaterialIcons
                  name="check-circle"
                  size={48}
                  color={darkMode ? '#64748b' : '#cbd5e1'}
                />
              </View>
              <Text className={`text-xl font-bold ${textColor} mb-2`}>No tasks yet!</Text>
              <Text className={`text-base ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                Start by adding a new task above
              </Text>
            </View>
          }
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
