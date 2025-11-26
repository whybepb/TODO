import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface TaskItemProps {
  id: string;
  text: string;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string) => void;
  darkMode: boolean;
}

export default function TaskItem({
  id,
  text,
  completed,
  onToggle,
  onDelete,
  onEdit,
  darkMode,
}: TaskItemProps) {
  const bgColor = darkMode ? 'bg-gray-800' : 'bg-white';
  const textColor = darkMode ? 'text-white' : 'text-gray-900';
  const completedTextColor = darkMode ? 'text-gray-500' : 'text-gray-400';
  const borderColor = darkMode ? 'border-gray-700' : 'border-gray-200';

  return (
    <TouchableOpacity
      className={`flex-row items-center justify-between rounded-xl ${bgColor} px-5 py-4 mb-3 border-l-4 shadow-sm ${
        completed ? 'border-emerald-500 opacity-75' : 'border-blue-500'
      }`}
      style={{
        backgroundColor: darkMode ? '#1e293b' : '#ffffff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: darkMode ? 0.2 : 0.08,
        shadowRadius: 3,
        elevation: 2,
      }}
      onPress={() => onToggle(id)}
      activeOpacity={0.7}
    >
      <View className="flex-1 flex-row items-center gap-4">
        <View className={`p-1 rounded-full ${completed ? 'bg-emerald-500' : 'bg-blue-100'}`}>
          <MaterialIcons
            name={completed ? 'check-circle' : 'radio-button-unchecked'}
            size={24}
            color={completed ? '#fff' : '#3b82f6'}
          />
        </View>
        <Text
          className={`flex-1 text-base font-medium ${
            completed ? `line-through ${completedTextColor}` : textColor
          }`}
          numberOfLines={2}
        >
          {text}
        </Text>
      </View>

      <View className="flex-row gap-1">
        <TouchableOpacity 
          onPress={() => onEdit(id)} 
          className={`p-2.5 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-blue-100'}`}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <MaterialIcons name="edit" size={18} color="#3b82f6" />
        </TouchableOpacity>
        <TouchableOpacity 
          onPress={() => onDelete(id)}
          className={`p-2.5 rounded-lg ${darkMode ? 'bg-gray-700' : 'bg-red-100'}`}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <MaterialIcons name="delete" size={18} color="#ef4444" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}
