import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

interface TaskItemProps {
  id: string;
  text: string;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskItem({ id, text, completed, onToggle, onDelete }: TaskItemProps) {
  return (
    <TouchableOpacity
      className={`flex-row items-center justify-between rounded-xl bg-white px-4 py-3.5 mb-2.5 border-l-4 ${
        completed ? 'border-emerald-500 opacity-60' : 'border-blue-500'
      }`}
      onPress={() => onToggle(id)}
    >
      <View className="flex-1 flex-row items-center gap-3">
        <MaterialIcons
          name={completed ? 'check-circle' : 'radio-button-unchecked'}
          size={24}
          color={completed ? '#10b981' : '#d1d5db'}
        />
        <Text
          className={`flex-1 text-base ${
            completed ? 'line-through text-gray-400' : 'text-gray-900'
          }`}
        >
          {text}
        </Text>
      </View>

      <TouchableOpacity onPress={() => onDelete(id)} className="ml-2 p-2">
        <MaterialIcons name="delete" size={20} color="#ef4444" />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}
