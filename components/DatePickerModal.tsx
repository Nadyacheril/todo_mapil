import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import DateTimePicker, { DateTimePickerEvent } from '@react-native-community/datetimepicker';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import { CustomButton } from './ui/CustomButton';

// 🟢 IMPORT ZUSTAND THEME STORE
import { useThemeStore } from '../store/useThemeStore';

interface DatePickerModalProps {
  value: string; // YYYY-MM-DD
  onChange: (date: string) => void;
  label?: string;
  error?: string | null;
}

export const DatePickerModal: React.FC<DatePickerModalProps> = ({
  value,
  onChange,
  label = 'Task Date',
  error,
}) => {
  const [showPicker, setShowPicker] = useState(false);

  // 🟢 Tarik state mode gelap
  const { isDarkMode } = useThemeStore();

  // 🟢 Warna Dinamis
  const textColor = isDarkMode ? '#ffffff' : Colors.text;
  const inputBgColor = isDarkMode ? '#2A2A2A' : Colors.card;
  const borderColor = isDarkMode ? '#444444' : Colors.border;
  const modalBgColor = isDarkMode ? '#1E1E1E' : Colors.card;
  const titleColor = isDarkMode ? '#ffffff' : Colors.primaryDark;
  const iconColor = isDarkMode ? '#aaaaaa' : Colors.textSecondary;

  // Parse current value string to Date
  const parseStringToDate = (str: string): Date => {
    try {
      if (!str) return new Date();
      const parts = str.split('-');
      if (parts.length === 3) {
        return new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
      }
      return new Date();
    } catch {
      return new Date();
    }
  };

  const [tempDate, setTempDate] = useState<Date>(parseStringToDate(value));

  // Format Date to YYYY-MM-DD
  const formatDateISO = (d: Date): string => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Format for display (e.g. "Monday, Aug 31, 2026")
  const formatDateDisplay = (str: string): string => {
    const d = parseStringToDate(str);
    return d.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const handleNativeChange = (_event: DateTimePickerEvent, selectedDate?: Date) => {
    if (Platform.OS === 'android') {
      setShowPicker(false);
      if (selectedDate) {
        onChange(formatDateISO(selectedDate));
      }
    } else {
      if (selectedDate) {
        setTempDate(selectedDate);
      }
    }
  };

  const handleIOSConfirm = () => {
    setShowPicker(false);
    onChange(formatDateISO(tempDate));
  };

  const openPicker = () => {
    setTempDate(parseStringToDate(value));
    setShowPicker(true);
  };

  return (
    <View style={styles.container}>
      {label ? <Text style={[styles.label, { color: textColor }]}>{label}</Text> : null}

      <TouchableOpacity
        activeOpacity={0.8}
        onPress={openPicker}
        style={[
          styles.inputButton,
          { backgroundColor: inputBgColor, borderColor: borderColor },
          !!error && styles.inputButtonError
        ]}
      >
        <Ionicons name="calendar-outline" size={20} color={Colors.primary} style={styles.icon} />
        <Text style={[styles.valueText, { color: textColor }]}>{formatDateDisplay(value)}</Text>
        <Ionicons name="chevron-down" size={18} color={iconColor} />
      </TouchableOpacity>

      {error ? <Text style={styles.errorText}>{error}</Text> : null}

      {/* Android DateTimePicker */}
      {showPicker && Platform.OS === 'android' && (
        <DateTimePicker
          value={parseStringToDate(value)}
          mode="date"
          display="default"
          onChange={handleNativeChange}
        />
      )}

      {/* iOS Modal DateTimePicker */}
      {Platform.OS === 'ios' && (
        <Modal
          visible={showPicker}
          transparent
          animationType="fade"
          onRequestClose={() => setShowPicker(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={[styles.modalContent, { backgroundColor: modalBgColor }]}>
              <View style={styles.modalHeader}>
                <Text style={[styles.modalTitle, { color: titleColor }]}>Select Date</Text>
                <TouchableOpacity onPress={() => setShowPicker(false)}>
                  <Ionicons name="close" size={22} color={iconColor} />
                </TouchableOpacity>
              </View>

              <DateTimePicker
                value={tempDate}
                mode="date"
                display="spinner"
                onChange={handleNativeChange}
                textColor={textColor}
                style={{ height: 180 }}
              />

              <View style={styles.modalActions}>
                <CustomButton
                  title="Cancel"
                  variant="outline"
                  size="small"
                  onPress={() => setShowPicker(false)}
                  style={{ flex: 1, marginRight: 10 }}
                />
                <CustomButton
                  title="Confirm"
                  variant="primary"
                  size="small"
                  onPress={handleIOSConfirm}
                  style={{ flex: 1 }}
                />
              </View>
            </View>
          </View>
        </Modal>
      )}

      {/* Web Fallback (if run on web/simulator) */}
      {showPicker && Platform.OS === 'web' && (
        <Modal
          visible={showPicker}
          transparent
          animationType="fade"
          onRequestClose={() => setShowPicker(false)}
        >
          <View style={styles.modalBackdrop}>
            <View style={[styles.modalContent, { backgroundColor: modalBgColor }]}>
              <View style={styles.modalHeader}>
                <Text style={[styles.modalTitle, { color: titleColor }]}>Select Date</Text>
                <TouchableOpacity onPress={() => setShowPicker(false)}>
                  <Ionicons name="close" size={22} color={iconColor} />
                </TouchableOpacity>
              </View>
              {/* Fallback simple date input */}
              <View style={{ paddingVertical: 20 }}>
                <Text style={{ textAlign: 'center', marginBottom: 12, color: iconColor }}>
                  Enter Date (YYYY-MM-DD):
                </Text>
                <CustomButton
                  title="Today"
                  variant="secondary"
                  size="small"
                  onPress={() => {
                    onChange(formatDateISO(new Date()));
                    setShowPicker(false);
                  }}
                />
              </View>
              <CustomButton
                title="Done"
                variant="primary"
                onPress={() => setShowPicker(false)}
              />
            </View>
          </View>
        </Modal>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 6,
    marginLeft: 2,
  },
  inputButton: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    borderWidth: 1.5,
    paddingHorizontal: 14,
    height: 50,
  },
  inputButtonError: {
    borderColor: Colors.danger,
  },
  icon: {
    marginRight: 10,
  },
  valueText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
  errorText: {
    fontSize: 12,
    color: Colors.danger,
    marginTop: 4,
    marginLeft: 4,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    borderRadius: 20,
    padding: 20,
    width: '100%',
    maxWidth: 340,
    shadowColor: Colors.primaryDark,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '700',
  },
  modalActions: {
    flexDirection: 'row',
    marginTop: 16,
  },
});