import React from 'react';
import { View, Text, TextInput, StyleSheet, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/colors';

// 🟢 IMPORT ZUSTAND THEME STORE
import { useThemeStore } from '../../store/useThemeStore';

interface CustomInputProps extends TextInputProps {
  label: string;
  error?: string | null;
  leftIcon?: keyof typeof Ionicons.glyphMap;
}

export function CustomInput({ label, error, leftIcon, style, ...props }: CustomInputProps) {
  // 🟢 Tarik state mode gelap
  const { isDarkMode } = useThemeStore();

  // 🟢 Bikin warna dinamis
  const textColor = isDarkMode ? '#ffffff' : Colors.primaryDark;
  const inputBgColor = isDarkMode ? '#2A2A2A' : '#F9F9F9'; // Warna kotak input jadi abu-abu gelap
  const borderColor = isDarkMode ? '#444444' : Colors.border;
  const placeholderColor = isDarkMode ? '#888888' : '#999999';

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>

      <View style={[
        styles.inputContainer,
        { backgroundColor: inputBgColor, borderColor: error ? Colors.danger : borderColor },
        style
      ]}>
        {leftIcon && (
          <Ionicons
            name={leftIcon}
            size={20}
            color={error ? Colors.danger : placeholderColor}
            style={styles.icon}
          />
        )}
        <TextInput
          style={[styles.input, { color: textColor }]}
          placeholderTextColor={placeholderColor}
          {...props}
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    paddingHorizontal: 12,
    minHeight: 50,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
  },
  errorText: {
    color: 'red', // Pakai Colors.danger kalau ada
    fontSize: 12,
    marginTop: 4,
  },
});