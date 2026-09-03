import React, { useRef } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';

// 🟢 IMPORT ZUSTAND THEME
import { useThemeStore } from '../store/useThemeStore';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onClear?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
  placeholder = 'Search tasks by title or description...',
  onClear,
}) => {
  const inputRef = useRef<TextInput>(null);

  // 🟢 Tarik state tema
  const { isDarkMode } = useThemeStore();
  const bgColor = isDarkMode ? '#1E1E1E' : Colors.card;
  const borderColor = isDarkMode ? '#333333' : Colors.border;
  const textColor = isDarkMode ? '#FFFFFF' : Colors.text;
  const placeholderColor = isDarkMode ? '#888888' : Colors.textMuted;

  const handleClear = () => {
    onChangeText('');
    if (onClear) onClear();
  };

  return (
    <Pressable
      style={[styles.container, { backgroundColor: bgColor, borderColor: borderColor }]}
      onPress={() => inputRef.current?.focus()}
    >
      <Ionicons name="search-outline" size={20} color={Colors.primary} style={styles.icon} />
      <TextInput
        ref={inputRef}
        style={[styles.input, { color: textColor }]}
        placeholder={placeholder}
        placeholderTextColor={placeholderColor}
        value={value}
        onChangeText={onChangeText}
        returnKeyType="search"
        autoCapitalize="none"
        autoCorrect={false}
      />
      {value.length > 0 && (
        <TouchableOpacity
          onPress={handleClear}
          hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
          style={styles.clearButton}
        >
          <Ionicons name="close-circle" size={18} color={placeholderColor} />
        </TouchableOpacity>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', borderRadius: 14, borderWidth: 1, paddingHorizontal: 14, height: 48, marginHorizontal: 16, marginVertical: 10, shadowColor: Colors.primaryDark, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 6, elevation: 2 },
  icon: { marginRight: 10 },
  input: { flex: 1, fontSize: 14.5, paddingVertical: 8, height: '100%' },
  clearButton: { padding: 4 },
});