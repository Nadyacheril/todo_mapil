// import React from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   TouchableOpacity,
//   ActivityIndicator,
// } from 'react-native';
// import { Ionicons } from '@expo/vector-icons';
// import { Todo } from '../types/todo';
// import Colors from '../constants/colors';

// interface TodoCardProps {
//   todo: Todo;
//   onPress: (todo: Todo) => void;
//   onToggleStatus: (todo: Todo) => void;
//   isToggling?: boolean;
// }

// export const TodoCard: React.FC<TodoCardProps> = ({
//   todo,
//   onPress,
//   onToggleStatus,
//   isToggling = false,
// }) => {
//   // Format readable date (e.g. "Aug 31, 2026")
//   const formatDateDisplay = (dateString: string) => {
//     if (!dateString) return '';
//     try {
//       const parts = dateString.split('-');
//       if (parts.length === 3) {
//         const year = parseInt(parts[0], 10);
//         const month = parseInt(parts[1], 10) - 1;
//         const day = parseInt(parts[2], 10);
//         const d = new Date(year, month, day);
//         return d.toLocaleDateString('en-US', {
//           month: 'short',
//           day: 'numeric',
//           year: 'numeric',
//         });
//       }
//       return dateString;
//     } catch {
//       return dateString;
//     }
//   };

//   return (
//     <TouchableOpacity
//       activeOpacity={0.7}
//       style={[
//         styles.card,
//         todo.is_done && styles.cardCompleted,
//       ]}
//       onPress={() => onPress(todo)}
//     >
//       {/* Status Checkbox Button */}
//       <TouchableOpacity
//         activeOpacity={0.6}
//         style={[
//           styles.checkbox,
//           todo.is_done && styles.checkboxCompleted,
//         ]}
//         onPress={() => onToggleStatus(todo)}
//         disabled={isToggling}
//         hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
//       >
//         {isToggling ? (
//           <ActivityIndicator size="small" color={Colors.primary} />
//         ) : todo.is_done ? (
//           <Ionicons name="checkmark" size={16} color={Colors.textWhite} />
//         ) : null}
//       </TouchableOpacity>

//       {/* Content */}
//       <View style={styles.content}>
//         <Text
//           style={[
//             styles.title,
//             todo.is_done && styles.titleCompleted,
//           ]}
//           numberOfLines={1}
//         >
//           {todo.title}
//         </Text>

//         {todo.description ? (
//           <Text
//             style={[
//               styles.description,
//               todo.is_done && styles.descriptionCompleted,
//             ]}
//             numberOfLines={2}
//           >
//             {todo.description}
//           </Text>
//         ) : null}

//         <View style={styles.footerRow}>
//           <View style={styles.dateBadge}>
//             <Ionicons
//               name="calendar-outline"
//               size={12}
//               color={todo.is_done ? Colors.textMuted : Colors.primary}
//               style={{ marginRight: 4 }}
//             />
//             <Text
//               style={[
//                 styles.dateText,
//                 todo.is_done && styles.dateTextCompleted,
//               ]}
//             >
//               {formatDateDisplay(todo.date)}
//             </Text>
//           </View>

//           <View
//             style={[
//               styles.statusBadge,
//               todo.is_done ? styles.statusBadgeCompleted : styles.statusBadgePending,
//             ]}
//           >
//             <Text
//               style={[
//                 styles.statusText,
//                 todo.is_done ? styles.statusTextCompleted : styles.statusTextPending,
//               ]}
//             >
//               {todo.is_done ? 'Completed' : 'Incomplete'}
//             </Text>
//           </View>
//         </View>
//       </View>

//       {/* Chevron indicator for edit */}
//       <View style={styles.arrowContainer}>
//         <Ionicons name="chevron-forward" size={18} color={Colors.textMuted} />
//       </View>
//     </TouchableOpacity>
//   );
// };

// const styles = StyleSheet.create({
//   card: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: Colors.card,
//     borderRadius: 16,
//     padding: 14,
//     marginHorizontal: 16,
//     marginBottom: 12,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     shadowColor: Colors.primaryDark,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.05,
//     shadowRadius: 6,
//     elevation: 2,
//   },
//   cardCompleted: {
//     backgroundColor: '#F8FAFC',
//     borderColor: Colors.borderLight,
//     opacity: 0.88,
//   },
//   checkbox: {
//     width: 26,
//     height: 26,
//     borderRadius: 13,
//     borderWidth: 2,
//     borderColor: Colors.primary,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginRight: 14,
//     backgroundColor: '#FFFFFF',
//   },
//   checkboxCompleted: {
//     backgroundColor: Colors.success,
//     borderColor: Colors.success,
//   },
//   content: {
//     flex: 1,
//     justifyContent: 'center',
//   },
//   title: {
//     fontSize: 16,
//     fontWeight: '700',
//     color: Colors.text,
//     marginBottom: 4,
//   },
//   titleCompleted: {
//     textDecorationLine: 'line-through',
//     color: Colors.textSecondary,
//     fontWeight: '500',
//   },
//   description: {
//     fontSize: 13.5,
//     color: Colors.textSecondary,
//     marginBottom: 8,
//     lineHeight: 18,
//   },
//   descriptionCompleted: {
//     color: Colors.textMuted,
//   },
//   footerRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//   },
//   dateBadge: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: Colors.primarySoft,
//     paddingHorizontal: 8,
//     paddingVertical: 3,
//     borderRadius: 6,
//   },
//   dateText: {
//     fontSize: 11.5,
//     fontWeight: '600',
//     color: Colors.primaryDark,
//   },
//   dateTextCompleted: {
//     color: Colors.textMuted,
//   },
//   statusBadge: {
//     paddingHorizontal: 8,
//     paddingVertical: 3,
//     borderRadius: 6,
//   },
//   statusBadgePending: {
//     backgroundColor: '#FEF3C7',
//   },
//   statusBadgeCompleted: {
//     backgroundColor: Colors.successLight,
//   },
//   statusText: {
//     fontSize: 11,
//     fontWeight: '700',
//   },
//   statusTextPending: {
//     color: '#B45309',
//   },
//   statusTextCompleted: {
//     color: '#047857',
//   },
//   arrowContainer: {
//     paddingLeft: 6,
//   },
// });

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Todo } from '../types/todo';
import Colors from '../constants/colors';

// 🟢 IMPORT ZUSTAND THEME
import { useThemeStore } from '../store/useThemeStore';

interface TodoCardProps {
  todo: Todo;
  onPress: (todo: Todo) => void;
  onToggleStatus: (todo: Todo) => void;
  isToggling?: boolean;
}

export const TodoCard: React.FC<TodoCardProps> = ({
  todo,
  onPress,
  onToggleStatus,
  isToggling = false,
}) => {
  // 🟢 Tarik state tema
  const { isDarkMode } = useThemeStore();

  // 🟢 Warna Dinamis
  const cardBg = isDarkMode ? '#1E1E1E' : Colors.card;
  const cardCompletedBg = isDarkMode ? '#121212' : '#F8FAFC';
  const borderColor = isDarkMode ? '#333333' : Colors.border;
  const textColor = isDarkMode ? '#FFFFFF' : Colors.text;
  const textSecondary = isDarkMode ? '#BBBBBB' : Colors.textSecondary;
  const textMuted = isDarkMode ? '#777777' : Colors.textMuted;
  const checkboxBg = isDarkMode ? '#1E1E1E' : '#FFFFFF';

  // Warna badge biar tetap cantik di Dark Mode
  const dateBadgeBg = isDarkMode ? '#2A2A2A' : Colors.primarySoft;
  const statusPendingBg = isDarkMode ? '#3D2E04' : '#FEF3C7';
  const statusPendingText = isDarkMode ? '#FCD34D' : '#B45309';
  const statusCompletedBg = isDarkMode ? '#064E3B' : Colors.successLight;
  const statusCompletedText = isDarkMode ? '#34D399' : '#047857';

  const formatDateDisplay = (dateString: string) => {
    if (!dateString) return '';
    try {
      const parts = dateString.split('-');
      if (parts.length === 3) {
        const year = parseInt(parts[0], 10);
        const month = parseInt(parts[1], 10) - 1;
        const day = parseInt(parts[2], 10);
        const d = new Date(year, month, day);
        return d.toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        });
      }
      return dateString;
    } catch {
      return dateString;
    }
  };

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={[
        styles.card,
        { backgroundColor: cardBg, borderColor: borderColor },
        todo.is_done && [styles.cardCompleted, { backgroundColor: cardCompletedBg }],
      ]}
      onPress={() => onPress(todo)}
    >
      <TouchableOpacity
        activeOpacity={0.6}
        style={[
          styles.checkbox,
          { backgroundColor: checkboxBg },
          todo.is_done && styles.checkboxCompleted,
        ]}
        onPress={() => onToggleStatus(todo)}
        disabled={isToggling}
        hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
      >
        {isToggling ? (
          <ActivityIndicator size="small" color={Colors.primary} />
        ) : todo.is_done ? (
          <Ionicons name="checkmark" size={16} color={Colors.textWhite} />
        ) : null}
      </TouchableOpacity>

      <View style={styles.content}>
        <Text
          style={[
            styles.title,
            { color: textColor },
            todo.is_done && [styles.titleCompleted, { color: textMuted }],
          ]}
          numberOfLines={1}
        >
          {todo.title}
        </Text>

        {todo.description ? (
          <Text
            style={[
              styles.description,
              { color: textSecondary },
              todo.is_done && [styles.descriptionCompleted, { color: textMuted }],
            ]}
            numberOfLines={2}
          >
            {todo.description}
          </Text>
        ) : null}

        <View style={styles.footerRow}>
          <View style={[styles.dateBadge, { backgroundColor: dateBadgeBg }]}>
            <Ionicons
              name="calendar-outline"
              size={12}
              color={todo.is_done ? textMuted : Colors.primary}
              style={{ marginRight: 4 }}
            />
            <Text style={[styles.dateText, { color: textColor }, todo.is_done && { color: textMuted }]}>
              {formatDateDisplay(todo.date)}
            </Text>
          </View>

          <View style={[styles.statusBadge, { backgroundColor: todo.is_done ? statusCompletedBg : statusPendingBg }]}>
            <Text style={[styles.statusText, { color: todo.is_done ? statusCompletedText : statusPendingText }]}>
              {todo.is_done ? 'Completed' : 'Incomplete'}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.arrowContainer}>
        <Ionicons name="chevron-forward" size={18} color={textMuted} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, padding: 14, marginHorizontal: 16, marginBottom: 12, borderWidth: 1, shadowColor: Colors.primaryDark, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 6, elevation: 2 },
  cardCompleted: { opacity: 0.88 },
  checkbox: { width: 26, height: 26, borderRadius: 13, borderWidth: 2, borderColor: Colors.primary, alignItems: 'center', justifyContent: 'center', marginRight: 14 },
  checkboxCompleted: { backgroundColor: Colors.success, borderColor: Colors.success },
  content: { flex: 1, justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: '700', marginBottom: 4 },
  titleCompleted: { textDecorationLine: 'line-through', fontWeight: '500' },
  description: { fontSize: 13.5, marginBottom: 8, lineHeight: 18 },
  descriptionCompleted: {},
  footerRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dateBadge: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  dateText: { fontSize: 11.5, fontWeight: '600' },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  statusText: { fontSize: 11, fontWeight: '700' },
  arrowContainer: { paddingLeft: 6 },
});