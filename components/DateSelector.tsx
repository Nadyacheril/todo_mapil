// import React, { useRef, useEffect } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   TouchableOpacity,
//   StyleSheet,
// } from 'react-native';
// import Colors from '../constants/colors';

// interface DateItem {
//   fullDate: string; // YYYY-MM-DD
//   dayName: string; // Mon, Tue, etc.
//   dayNumber: number; // 1..31
//   monthName: string; // Jan, Feb, etc.
//   isToday: boolean;
// }

// interface DateSelectorProps {
//   selectedDate: string; // YYYY-MM-DD or 'ALL'
//   onSelectDate: (date: string) => void;
// }

// // Helper to format local date as YYYY-MM-DD
// export const formatLocalDate = (date: Date): string => {
//   const year = date.getFullYear();
//   const month = String(date.getMonth() + 1).padStart(2, '0');
//   const day = String(date.getDate()).padStart(2, '0');
//   return `${year}-${month}-${day}`;
// };

// export const DateSelector: React.FC<DateSelectorProps> = ({
//   selectedDate,
//   onSelectDate,
// }) => {
//   const scrollViewRef = useRef<ScrollView>(null);

//   // Generate date list (-7 days to +21 days)
//   const dates: DateItem[] = React.useMemo(() => {
//     const list: DateItem[] = [];
//     const today = new Date();
//     const todayISO = formatLocalDate(today);

//     const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
//     const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

//     for (let i = -5; i <= 20; i++) {
//       const d = new Date();
//       d.setDate(today.getDate() + i);
//       const iso = formatLocalDate(d);

//       list.push({
//         fullDate: iso,
//         dayName: dayNames[d.getDay()],
//         dayNumber: d.getDate(),
//         monthName: monthNames[d.getMonth()],
//         isToday: iso === todayISO,
//       });
//     }
//     return list;
//   }, []);

//   // Auto-scroll to selected date on mount
//   useEffect(() => {
//     const todayIndex = dates.findIndex((d) => d.fullDate === selectedDate);
//     if (todayIndex > 0 && scrollViewRef.current) {
//       setTimeout(() => {
//         // Approximate item width (64px) + margin (8px)
//         const scrollPosition = Math.max(0, (todayIndex - 2) * 72);
//         scrollViewRef.current?.scrollTo({ x: scrollPosition, animated: true });
//       }, 250);
//     }
//   }, []);

//   const todayISO = formatLocalDate(new Date());

//   return (
//     <View style={styles.container}>
//       <View style={styles.headerRow}>
//         <Text style={styles.sectionTitle}>Filter by Date</Text>
//         {selectedDate !== todayISO && (
//           <TouchableOpacity
//             onPress={() => onSelectDate(todayISO)}
//             style={styles.todayButton}
//           >
//             <Text style={styles.todayButtonText}>Go to Today</Text>
//           </TouchableOpacity>
//         )}
//       </View>

//       <ScrollView
//         ref={scrollViewRef}
//         horizontal
//         showsHorizontalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}
//       >
//         {dates.map((item) => {
//           const isSelected = selectedDate === item.fullDate;
//           return (
//             <TouchableOpacity
//               key={item.fullDate}
//               activeOpacity={0.8}
//               onPress={() => onSelectDate(item.fullDate)}
//               style={[
//                 styles.dateCard,
//                 isSelected && styles.dateCardSelected,
//                 item.isToday && !isSelected && styles.dateCardToday,
//               ]}
//             >
//               <Text
//                 style={[
//                   styles.dayName,
//                   isSelected && styles.dayNameSelected,
//                   item.isToday && !isSelected && styles.dayNameToday,
//                 ]}
//               >
//                 {item.dayName}
//               </Text>
//               <Text
//                 style={[
//                   styles.dayNumber,
//                   isSelected && styles.dayNumberSelected,
//                   item.isToday && !isSelected && styles.dayNumberToday,
//                 ]}
//               >
//                 {item.dayNumber}
//               </Text>
//               <Text
//                 style={[
//                   styles.monthName,
//                   isSelected && styles.monthNameSelected,
//                   item.isToday && !isSelected && styles.monthNameToday,
//                 ]}
//               >
//                 {item.monthName}
//               </Text>
//               {item.isToday && (
//                 <View
//                   style={[
//                     styles.todayDot,
//                     isSelected && styles.todayDotSelected,
//                   ]}
//                 />
//               )}
//             </TouchableOpacity>
//           );
//         })}
//       </ScrollView>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     marginVertical: 6,
//   },
//   headerRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//     marginBottom: 8,
//   },
//   sectionTitle: {
//     fontSize: 14,
//     fontWeight: '700',
//     color: Colors.textSecondary,
//     textTransform: 'uppercase',
//     letterSpacing: 0.5,
//   },
//   todayButton: {
//     paddingVertical: 2,
//     paddingHorizontal: 8,
//     borderRadius: 6,
//     backgroundColor: Colors.primarySoft,
//   },
//   todayButtonText: {
//     fontSize: 12,
//     fontWeight: '600',
//     color: Colors.primary,
//   },
//   scrollContent: {
//     paddingHorizontal: 16,
//     paddingBottom: 6,
//     gap: 10,
//   },
//   dateCard: {
//     width: 62,
//     height: 84,
//     borderRadius: 16,
//     backgroundColor: Colors.card,
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderWidth: 1,
//     borderColor: Colors.border,
//     paddingVertical: 6,
//     shadowColor: Colors.primaryDark,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.04,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   dateCardToday: {
//     borderColor: Colors.primaryBorder,
//     backgroundColor: Colors.primarySoft,
//   },
//   dateCardSelected: {
//     backgroundColor: Colors.primary,
//     borderColor: Colors.primary,
//     shadowColor: Colors.primary,
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.25,
//     shadowRadius: 8,
//     elevation: 5,
//     transform: [{ scale: 1.04 }],
//   },
//   dayName: {
//     fontSize: 12,
//     fontWeight: '600',
//     color: Colors.textSecondary,
//     marginBottom: 2,
//   },
//   dayNameSelected: {
//     color: 'rgba(255, 255, 255, 0.85)',
//   },
//   dayNameToday: {
//     color: Colors.primary,
//   },
//   dayNumber: {
//     fontSize: 18,
//     fontWeight: '700',
//     color: Colors.text,
//   },
//   dayNumberSelected: {
//     color: Colors.textWhite,
//   },
//   dayNumberToday: {
//     color: Colors.primaryDark,
//   },
//   monthName: {
//     fontSize: 10,
//     fontWeight: '500',
//     color: Colors.textMuted,
//     marginTop: 1,
//   },
//   monthNameSelected: {
//     color: 'rgba(255, 255, 255, 0.75)',
//   },
//   monthNameToday: {
//     color: Colors.primary,
//   },
//   todayDot: {
//     width: 4,
//     height: 4,
//     borderRadius: 2,
//     backgroundColor: Colors.primary,
//     marginTop: 3,
//   },
//   todayDotSelected: {
//     backgroundColor: Colors.textWhite,
//   },
// });


import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Colors from '../constants/colors';

// 🟢 IMPORT ZUSTAND THEME
import { useThemeStore } from '../store/useThemeStore';

interface DateItem {
  fullDate: string;
  dayName: string;
  dayNumber: number;
  monthName: string;
  isToday: boolean;
}

interface DateSelectorProps {
  selectedDate: string;
  onSelectDate: (date: string) => void;
}

export const formatLocalDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

export const DateSelector: React.FC<DateSelectorProps> = ({
  selectedDate,
  onSelectDate,
}) => {
  const scrollViewRef = useRef<ScrollView>(null);

  // 🟢 Tarik state tema
  const { isDarkMode } = useThemeStore();
  const cardBg = isDarkMode ? '#1E1E1E' : Colors.card;
  const borderColor = isDarkMode ? '#333333' : Colors.border;
  const textColor = isDarkMode ? '#FFFFFF' : Colors.text;
  const textMuted = isDarkMode ? '#888888' : Colors.textSecondary;
  const todayCardBg = isDarkMode ? '#2A2A2A' : Colors.primarySoft;

  const dates: DateItem[] = React.useMemo(() => {
    const list: DateItem[] = [];
    const today = new Date();
    const todayISO = formatLocalDate(today);
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    for (let i = -5; i <= 20; i++) {
      const d = new Date();
      d.setDate(today.getDate() + i);
      const iso = formatLocalDate(d);
      list.push({
        fullDate: iso, dayName: dayNames[d.getDay()], dayNumber: d.getDate(), monthName: monthNames[d.getMonth()], isToday: iso === todayISO,
      });
    }
    return list;
  }, []);

  useEffect(() => {
    const todayIndex = dates.findIndex((d) => d.fullDate === selectedDate);
    if (todayIndex > 0 && scrollViewRef.current) {
      setTimeout(() => {
        const scrollPosition = Math.max(0, (todayIndex - 2) * 72);
        scrollViewRef.current?.scrollTo({ x: scrollPosition, animated: true });
      }, 250);
    }
  }, []);

  const todayISO = formatLocalDate(new Date());

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={[styles.sectionTitle, { color: textMuted }]}>Filter by Date</Text>
        {selectedDate !== todayISO && (
          <TouchableOpacity onPress={() => onSelectDate(todayISO)} style={[styles.todayButton, { backgroundColor: todayCardBg }]}>
            <Text style={styles.todayButtonText}>Go to Today</Text>
          </TouchableOpacity>
        )}
      </View>

      <ScrollView ref={scrollViewRef} horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {dates.map((item) => {
          const isSelected = selectedDate === item.fullDate;
          return (
            <TouchableOpacity
              key={item.fullDate}
              activeOpacity={0.8}
              onPress={() => onSelectDate(item.fullDate)}
              style={[
                styles.dateCard,
                { backgroundColor: cardBg, borderColor: borderColor },
                item.isToday && !isSelected && [styles.dateCardToday, { backgroundColor: todayCardBg, borderColor: Colors.primary }],
                isSelected && styles.dateCardSelected,
              ]}
            >
              <Text style={[styles.dayName, { color: textMuted }, item.isToday && !isSelected && styles.dayNameToday, isSelected && styles.dayNameSelected]}>
                {item.dayName}
              </Text>
              <Text style={[styles.dayNumber, { color: textColor }, item.isToday && !isSelected && styles.dayNumberToday, isSelected && styles.dayNumberSelected]}>
                {item.dayNumber}
              </Text>
              <Text style={[styles.monthName, { color: textMuted }, item.isToday && !isSelected && styles.monthNameToday, isSelected && styles.monthNameSelected]}>
                {item.monthName}
              </Text>
              {item.isToday && (
                <View style={[styles.todayDot, isSelected && styles.todayDotSelected]} />
              )}
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginVertical: 6 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, marginBottom: 8 },
  sectionTitle: { fontSize: 14, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  todayButton: { paddingVertical: 2, paddingHorizontal: 8, borderRadius: 6 },
  todayButtonText: { fontSize: 12, fontWeight: '600', color: Colors.primary },
  scrollContent: { paddingHorizontal: 16, paddingBottom: 6, gap: 10 },
  dateCard: { width: 62, height: 84, borderRadius: 16, alignItems: 'center', justifyContent: 'center', borderWidth: 1, paddingVertical: 6, shadowColor: Colors.primaryDark, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 2 },
  dateCardToday: {},
  dateCardSelected: { backgroundColor: Colors.primary, borderColor: Colors.primary, shadowColor: Colors.primary, shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.25, shadowRadius: 8, elevation: 5, transform: [{ scale: 1.04 }] },
  dayName: { fontSize: 12, fontWeight: '600', marginBottom: 2 },
  dayNameSelected: { color: 'rgba(255, 255, 255, 0.85)' },
  dayNameToday: { color: Colors.primary },
  dayNumber: { fontSize: 18, fontWeight: '700' },
  dayNumberSelected: { color: Colors.textWhite },
  dayNumberToday: { color: Colors.primary },
  monthName: { fontSize: 10, fontWeight: '500', marginTop: 1 },
  monthNameSelected: { color: 'rgba(255, 255, 255, 0.75)' },
  monthNameToday: { color: Colors.primary },
  todayDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: Colors.primary, marginTop: 3 },
  todayDotSelected: { backgroundColor: Colors.textWhite },
});