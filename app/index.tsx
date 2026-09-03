// import React, { useState, useCallback } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   FlatList,
//   RefreshControl,
//   TouchableOpacity,
//   Alert,
//   StatusBar,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { useRouter, useFocusEffect } from 'expo-router';
// import { Ionicons } from '@expo/vector-icons';
// import { useAuth } from '../contexts/AuthContext';
// import { supabase } from '../lib/supabase';
// import { Todo, TodoStats } from '../types/todo';
// import Colors from '../constants/colors';
// import { DateSelector, formatLocalDate } from '../components/DateSelector';
// import { SearchBar } from '../components/SearchBar';
// import { TodoCard } from '../components/TodoCard';
// import { EmptyState } from '../components/EmptyState';
// import { FloatingActionButton } from '../components/FloatingActionButton';
// import { Loading } from '../components/ui/Loading';

// export default function HomeScreen() {
//   const router = useRouter();
//   const { user, signOut } = useAuth();

//   const [todos, setTodos] = useState<Todo[]>([]);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [refreshing, setRefreshing] = useState<boolean>(false);
//   const [selectedDate, setSelectedDate] = useState<string>(formatLocalDate(new Date()));
//   const [filterAllDates, setFilterAllDates] = useState<boolean>(false);
//   const [searchQuery, setSearchQuery] = useState<string>('');
//   const [togglingTodoId, setTogglingTodoId] = useState<string | null>(null);

//   // Fetch todos for the logged-in user
//   const fetchTodos = async (isRefresh: boolean = false) => {
//     if (!user) return;

//     if (!isRefresh) setLoading(true);

//     try {
//       const { data, error } = await supabase
//         .from('todos')
//         .select('*')
//         .eq('user_id', user.id)
//         .order('created_at', { ascending: false });

//       if (error) {
//         console.error('Error fetching todos:', error.message);
//       } else {
//         setTodos((data as Todo[]) || []);
//       }
//     } catch (err: any) {
//       console.error('Unexpected error fetching todos:', err);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   };

//   // Refresh automatically whenever screen is focused
//   useFocusEffect(
//     useCallback(() => {
//       fetchTodos();
//     }, [user?.id])
//   );

//   const handleRefresh = () => {
//     setRefreshing(true);
//     fetchTodos(true);
//   };

//   // Toggle completion status directly from Home screen
//   const handleToggleStatus = async (todo: Todo) => {
//     const newStatus = !todo.is_done;
//     setTogglingTodoId(todo.id);

//     // Optimistic state update
//     setTodos((prev) =>
//       prev.map((item) => (item.id === todo.id ? { ...item, is_done: newStatus } : item))
//     );

//     try {
//       const { error } = await supabase
//         .from('todos')
//         .update({ is_done: newStatus })
//         .eq('id', todo.id)
//         .eq('user_id', user?.id ?? '');

//       if (error) {
//         console.error('Error toggling status:', error.message);
//         // Revert on error
//         setTodos((prev) =>
//           prev.map((item) => (item.id === todo.id ? { ...item, is_done: !newStatus } : item))
//         );
//         Alert.alert('Error', 'Failed to update task status.');
//       }
//     } catch (err) {
//       console.error('Unexpected error toggling status:', err);
//       // Revert on error
//       setTodos((prev) =>
//         prev.map((item) => (item.id === todo.id ? { ...item, is_done: !newStatus } : item))
//       );
//     } finally {
//       setTogglingTodoId(null);
//     }
//   };

//   // Navigate to Edit Screen
//   const handleTodoPress = (todo: Todo) => {
//     router.push({
//       pathname: '/edit/[id]',
//       params: { id: todo.id },
//     });
//   };

//   // Logout confirmation
//   const handleLogout = () => {
//     Alert.alert(
//       'Sign Out',
//       'Are you sure you want to sign out of your account?',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Sign Out',
//           style: 'destructive',
//           onPress: async () => {
//             await signOut();
//             router.replace('/(auth)/login');
//           },
//         },
//       ]
//     );
//   };

//   // Filter todos by date / all tasks & search query
//   const filteredTodos = todos.filter((todo) => {
//     const matchesDate = filterAllDates || todo.date === selectedDate;
//     const query = searchQuery.trim().toLowerCase();
//     if (!query) return matchesDate;

//     const matchesTitle = todo.title.toLowerCase().includes(query);
//     const matchesDescription = todo.description
//       ? todo.description.toLowerCase().includes(query)
//       : false;

//     return matchesDate && (matchesTitle || matchesDescription);
//   });

//   // Calculate stats for current active view
//   const activeTodos = filterAllDates ? todos : todos.filter((t) => t.date === selectedDate);
//   const stats: TodoStats = {
//     total: activeTodos.length,
//     completed: activeTodos.filter((t) => t.is_done).length,
//     pending: activeTodos.filter((t) => !t.is_done).length,
//   };

//   // Extract user display name from email
//   const userGreeting = user?.email ? user.email.split('@')[0] : 'User';

//   return (
//     <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
//       <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />

//       {/* Header Section */}
//       <View style={styles.header}>
//         <View style={styles.greetingContainer}>
//           <Text style={styles.greetingTitle}>Hello, {userGreeting}! 👋</Text>
//           <Text style={styles.greetingSubtitle}>Let's complete your tasks today.</Text>
//         </View>

//         <TouchableOpacity
//           style={styles.logoutButton}
//           onPress={handleLogout}
//           hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
//           accessibilityLabel="Sign Out"
//         >
//           <Ionicons name="log-out-outline" size={22} color={Colors.danger} />
//         </TouchableOpacity>
//       </View>

//       {/* Quick Statistics Banner */}
//       <View style={styles.statsContainer}>
//         <View style={[styles.statBox, styles.statBoxTotal]}>
//           <Text style={styles.statNumber}>{stats.total}</Text>
//           <Text style={styles.statLabel}>Tasks</Text>
//         </View>
//         <View style={[styles.statBox, styles.statBoxPending]}>
//           <Text style={[styles.statNumber, { color: '#D97706' }]}>{stats.pending}</Text>
//           <Text style={styles.statLabel}>Pending</Text>
//         </View>
//         <View style={[styles.statBox, styles.statBoxCompleted]}>
//           <Text style={[styles.statNumber, { color: '#059669' }]}>{stats.completed}</Text>
//           <Text style={styles.statLabel}>Completed</Text>
//         </View>
//       </View>

//       {/* Real-time Search Bar */}
//       <SearchBar
//         value={searchQuery}
//         onChangeText={setSearchQuery}
//         onClear={() => setSearchQuery('')}
//       />

//       {/* Filter Mode Buttons (By Date vs All Tasks) */}
//       <View style={styles.filterControlRow}>
//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => setFilterAllDates(false)}
//           style={[styles.filterToggleBtn, !filterAllDates && styles.filterToggleBtnActive]}
//         >
//           <Ionicons
//             name="calendar-outline"
//             size={14}
//             color={!filterAllDates ? Colors.textWhite : Colors.primary}
//             style={{ marginRight: 5 }}
//           />
//           <Text style={[styles.filterToggleText, !filterAllDates && styles.filterToggleTextActive]}>
//             By Date
//           </Text>
//         </TouchableOpacity>

//         <TouchableOpacity
//           activeOpacity={0.8}
//           onPress={() => setFilterAllDates(true)}
//           style={[styles.filterToggleBtn, filterAllDates && styles.filterToggleBtnActive]}
//         >
//           <Ionicons
//             name="list-outline"
//             size={14}
//             color={filterAllDates ? Colors.textWhite : Colors.primary}
//             style={{ marginRight: 5 }}
//           />
//           <Text style={[styles.filterToggleText, filterAllDates && styles.filterToggleTextActive]}>
//             All Tasks ({todos.length})
//           </Text>
//         </TouchableOpacity>
//       </View>

//       {/* Horizontal Date Selector (visible when 'By Date' is active) */}
//       {!filterAllDates && (
//         <DateSelector
//           selectedDate={selectedDate}
//           onSelectDate={(date) => setSelectedDate(date)}
//         />
//       )}

//       {/* Main Todo List */}
//       {loading && !refreshing ? (
//         <Loading message="Fetching your tasks..." />
//       ) : (
//         <FlatList
//           data={filteredTodos}
//           keyExtractor={(item) => item.id}
//           renderItem={({ item }) => (
//             <TodoCard
//               todo={item}
//               onPress={handleTodoPress}
//               onToggleStatus={handleToggleStatus}
//               isToggling={togglingTodoId === item.id}
//             />
//           )}
//           contentContainerStyle={styles.listContent}
//           showsVerticalScrollIndicator={false}
//           refreshControl={
//             <RefreshControl
//               refreshing={refreshing}
//               onRefresh={handleRefresh}
//               colors={[Colors.primary]}
//               tintColor={Colors.primary}
//             />
//           }
//           ListEmptyComponent={
//             <EmptyState
//               title={
//                 searchQuery
//                   ? 'No matching tasks found'
//                   : filterAllDates
//                   ? 'No tasks created yet.'
//                   : 'No Todos for this date yet.'
//               }
//               description={
//                 searchQuery
//                   ? 'Try searching with different keywords.'
//                   : 'Tap the + button below to create your first task!'
//               }
//               icon={searchQuery ? 'search-outline' : 'calendar-outline'}
//             />
//           }
//         />
//       )}

//       {/* Floating Action Button */}
//       <FloatingActionButton
//         onPress={() => router.push('/create')}
//       />
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: Colors.background,
//   },
//   header: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingHorizontal: 20,
//     paddingTop: 12,
//     paddingBottom: 10,
//   },
//   greetingContainer: {
//     flex: 1,
//   },
//   greetingTitle: {
//     fontSize: 22,
//     fontWeight: '800',
//     color: Colors.primaryDark,
//   },
//   greetingSubtitle: {
//     fontSize: 13.5,
//     color: Colors.textSecondary,
//     marginTop: 2,
//     fontWeight: '500',
//   },
//   logoutButton: {
//     width: 42,
//     height: 42,
//     borderRadius: 21,
//     backgroundColor: Colors.card,
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderWidth: 1,
//     borderColor: Colors.border,
//     shadowColor: Colors.primaryDark,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.05,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   statsContainer: {
//     flexDirection: 'row',
//     paddingHorizontal: 16,
//     gap: 10,
//     marginVertical: 8,
//   },
//   statBox: {
//     flex: 1,
//     backgroundColor: Colors.card,
//     borderRadius: 14,
//     paddingVertical: 10,
//     paddingHorizontal: 12,
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: Colors.border,
//     shadowColor: Colors.primaryDark,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.04,
//     shadowRadius: 4,
//     elevation: 2,
//   },
//   statBoxTotal: {
//     borderLeftWidth: 3.5,
//     borderLeftColor: Colors.primary,
//   },
//   statBoxPending: {
//     borderLeftWidth: 3.5,
//     borderLeftColor: Colors.warning,
//   },
//   statBoxCompleted: {
//     borderLeftWidth: 3.5,
//     borderLeftColor: Colors.success,
//   },
//   statNumber: {
//     fontSize: 18,
//     fontWeight: '800',
//     color: Colors.primaryDark,
//   },
//   statLabel: {
//     fontSize: 11,
//     fontWeight: '600',
//     color: Colors.textSecondary,
//     marginTop: 1,
//   },
//   filterControlRow: {
//     flexDirection: 'row',
//     paddingHorizontal: 16,
//     marginTop: 2,
//     marginBottom: 8,
//     gap: 10,
//   },
//   filterToggleBtn: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingVertical: 7,
//     paddingHorizontal: 14,
//     borderRadius: 20,
//     backgroundColor: Colors.card,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     shadowColor: Colors.primaryDark,
//     shadowOffset: { width: 0, height: 1 },
//     shadowOpacity: 0.04,
//     shadowRadius: 3,
//     elevation: 1,
//   },
//   filterToggleBtnActive: {
//     backgroundColor: Colors.primary,
//     borderColor: Colors.primary,
//     shadowOpacity: 0.15,
//     elevation: 3,
//   },
//   filterToggleText: {
//     fontSize: 12.5,
//     fontWeight: '600',
//     color: Colors.primaryDark,
//   },
//   filterToggleTextActive: {
//     color: Colors.textWhite,
//   },
//   listContent: {
//     paddingBottom: 90,
//     paddingTop: 4,
//     flexGrow: 1,
//   },
// });

import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  Alert,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, useFocusEffect } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { Todo, TodoStats } from '../types/todo';
import Colors from '../constants/colors';
import { DateSelector, formatLocalDate } from '../components/DateSelector';
import { SearchBar } from '../components/SearchBar';
import { TodoCard } from '../components/TodoCard';
import { EmptyState } from '../components/EmptyState';
import { FloatingActionButton } from '../components/FloatingActionButton';
import { Loading } from '../components/ui/Loading';

// 🟢 IMPORT ZUSTAND STORES KITA
import { useTodoStore } from '../store/useTodoStore';
import { useThemeStore } from '../store/useThemeStore';

export default function HomeScreen() {
  const router = useRouter();
  const { user, signOut } = useAuth();

  // 🟢 AMBIL STATE & FUNGSI DARI ZUSTAND
  const { todos, fetchTodos, toggleTodo } = useTodoStore();
  const { isDarkMode, toggleTheme } = useThemeStore();

  // State lokal khusus untuk UI (TIDAK berhubungan dengan data Todo)
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<string>(formatLocalDate(new Date()));
  const [filterAllDates, setFilterAllDates] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [togglingTodoId, setTogglingTodoId] = useState<string | null>(null);

  // 🟢 LOGIKA FETCH DATA PINDAH KE ZUSTAND
  const loadData = async (isRefresh: boolean = false) => {
    if (!user) return;
    if (!isRefresh) setLoading(true);

    try {
      await fetchTodos(user.id);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Refresh otomatis saat layar dibuka
  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [user?.id])
  );

  const handleRefresh = () => {
    setRefreshing(true);
    loadData(true);
  };

  // 🟢 LOGIKA TOGGLE STATUS PINDAH KE ZUSTAND
  const handleToggleStatus = async (todo: Todo) => {
    setTogglingTodoId(todo.id);
    try {
      await toggleTodo(todo.id, todo.is_done);
    } finally {
      setTogglingTodoId(null);
    }
  };

  const handleTodoPress = (todo: Todo) => {
    router.push({
      pathname: '/edit/[id]',
      params: { id: todo.id },
    });
  };

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: async () => {
          await signOut();
          router.replace('/(auth)/login');
        },
      },
    ]);
  };

  // Filter & Search Logic
  const filteredTodos = todos.filter((todo) => {
    const matchesDate = filterAllDates || todo.date === selectedDate;
    const query = searchQuery.trim().toLowerCase();
    if (!query) return matchesDate;

    const matchesTitle = todo.title.toLowerCase().includes(query);
    const matchesDescription = todo.description
      ? todo.description.toLowerCase().includes(query)
      : false;

    return matchesDate && (matchesTitle || matchesDescription);
  });

  const activeTodos = filterAllDates ? todos : todos.filter((t) => t.date === selectedDate);
  const stats: TodoStats = {
    total: activeTodos.length,
    completed: activeTodos.filter((t) => t.is_done).length,
    pending: activeTodos.filter((t) => !t.is_done).length,
  };

  const userGreeting = user?.email ? user.email.split('@')[0] : 'User';

  // 🟢 DINAMIS WARNA TEMA DARI ZUSTAND
  const bgColor = isDarkMode ? '#121212' : Colors.background;
  const textColor = isDarkMode ? '#ffffff' : Colors.primaryDark;
  const subTextColor = isDarkMode ? '#aaaaaa' : Colors.textSecondary;
  const cardColor = isDarkMode ? '#1E1E1E' : Colors.card;

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: bgColor }]} edges={['top', 'left', 'right']}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} backgroundColor={bgColor} />

      {/* Header Section */}
      <View style={styles.header}>
        <View style={styles.greetingContainer}>
          <Text style={[styles.greetingTitle, { color: textColor }]}>Hello, {userGreeting}! 👋</Text>
          <Text style={[styles.greetingSubtitle, { color: subTextColor }]}>Let's complete your tasks today.</Text>
        </View>

        <View style={{ flexDirection: 'row', gap: 10 }}>
          {/* 🟢 TOMBOL GANTI TEMA (DARK/LIGHT) */}
          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: cardColor }]}
            onPress={toggleTheme}
            accessibilityLabel="Toggle Theme"
          >
            <Ionicons name={isDarkMode ? 'sunny-outline' : 'moon-outline'} size={22} color={textColor} />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.actionButton, { backgroundColor: cardColor }]}
            onPress={handleLogout}
            accessibilityLabel="Sign Out"
          >
            <Ionicons name="log-out-outline" size={22} color={Colors.danger} />
          </TouchableOpacity>
        </View>
      </View>

      {/* Quick Statistics Banner */}
      <View style={styles.statsContainer}>
        <View style={[styles.statBox, styles.statBoxTotal, { backgroundColor: cardColor }]}>
          <Text style={[styles.statNumber, { color: textColor }]}>{stats.total}</Text>
          <Text style={styles.statLabel}>Tasks</Text>
        </View>
        <View style={[styles.statBox, styles.statBoxPending, { backgroundColor: cardColor }]}>
          <Text style={[styles.statNumber, { color: '#D97706' }]}>{stats.pending}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        <View style={[styles.statBox, styles.statBoxCompleted, { backgroundColor: cardColor }]}>
          <Text style={[styles.statNumber, { color: '#059669' }]}>{stats.completed}</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
      </View>

      <SearchBar value={searchQuery} onChangeText={setSearchQuery} onClear={() => setSearchQuery('')} />

      {/* Filter Mode Buttons */}
      <View style={styles.filterControlRow}>
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setFilterAllDates(false)}
          style={[styles.filterToggleBtn, !filterAllDates && styles.filterToggleBtnActive, { backgroundColor: !filterAllDates ? Colors.primary : cardColor }]}
        >
          <Ionicons name="calendar-outline" size={14} color={!filterAllDates ? Colors.textWhite : Colors.primary} style={{ marginRight: 5 }} />
          <Text style={[styles.filterToggleText, !filterAllDates && styles.filterToggleTextActive, { color: !filterAllDates ? Colors.textWhite : textColor }]}>
            By Date
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => setFilterAllDates(true)}
          style={[styles.filterToggleBtn, filterAllDates && styles.filterToggleBtnActive, { backgroundColor: filterAllDates ? Colors.primary : cardColor }]}
        >
          <Ionicons name="list-outline" size={14} color={filterAllDates ? Colors.textWhite : Colors.primary} style={{ marginRight: 5 }} />
          <Text style={[styles.filterToggleText, filterAllDates && styles.filterToggleTextActive, { color: filterAllDates ? Colors.textWhite : textColor }]}>
            All Tasks ({todos.length})
          </Text>
        </TouchableOpacity>
      </View>

      {!filterAllDates && (
        <DateSelector selectedDate={selectedDate} onSelectDate={(date) => setSelectedDate(date)} />
      )}

      {loading && !refreshing ? (
        <Loading message="Fetching your tasks..." />
      ) : (
        <FlatList
          data={filteredTodos}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TodoCard
              todo={item}
              onPress={handleTodoPress}
              onToggleStatus={handleToggleStatus}
              isToggling={togglingTodoId === item.id}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={handleRefresh} colors={[Colors.primary]} tintColor={Colors.primary} />}
          ListEmptyComponent={
            <EmptyState
              title={searchQuery ? 'No matching tasks found' : filterAllDates ? 'No tasks created yet.' : 'No Todos for this date yet.'}
              description={searchQuery ? 'Try searching with different keywords.' : 'Tap the + button below to create your first task!'}
              icon={searchQuery ? 'search-outline' : 'calendar-outline'}
            />
          }
        />
      )}

      <FloatingActionButton onPress={() => router.push('/create')} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 12, paddingBottom: 10 },
  greetingContainer: { flex: 1 },
  greetingTitle: { fontSize: 22, fontWeight: '800' },
  greetingSubtitle: { fontSize: 13.5, marginTop: 2, fontWeight: '500' },
  actionButton: { width: 42, height: 42, borderRadius: 21, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: Colors.border, shadowColor: Colors.primaryDark, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2 },
  statsContainer: { flexDirection: 'row', paddingHorizontal: 16, gap: 10, marginVertical: 8 },
  statBox: { flex: 1, borderRadius: 14, paddingVertical: 10, paddingHorizontal: 12, alignItems: 'center', borderWidth: 1, borderColor: Colors.border, shadowColor: Colors.primaryDark, shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.04, shadowRadius: 4, elevation: 2 },
  statBoxTotal: { borderLeftWidth: 3.5, borderLeftColor: Colors.primary },
  statBoxPending: { borderLeftWidth: 3.5, borderLeftColor: Colors.warning },
  statBoxCompleted: { borderLeftWidth: 3.5, borderLeftColor: Colors.success },
  statNumber: { fontSize: 18, fontWeight: '800' },
  statLabel: { fontSize: 11, fontWeight: '600', color: Colors.textSecondary, marginTop: 1 },
  filterControlRow: { flexDirection: 'row', paddingHorizontal: 16, marginTop: 2, marginBottom: 8, gap: 10 },
  filterToggleBtn: { flexDirection: 'row', alignItems: 'center', paddingVertical: 7, paddingHorizontal: 14, borderRadius: 20, borderWidth: 1, borderColor: Colors.border, shadowColor: Colors.primaryDark, shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.04, shadowRadius: 3, elevation: 1 },
  filterToggleBtnActive: { borderColor: Colors.primary, shadowOpacity: 0.15, elevation: 3 },
  filterToggleText: { fontSize: 12.5, fontWeight: '600' },
  filterToggleTextActive: { color: Colors.textWhite },
  listContent: { paddingBottom: 90, paddingTop: 4, flexGrow: 1 },
});