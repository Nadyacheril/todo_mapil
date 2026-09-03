// import React, { useState, useEffect } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
//   TouchableOpacity,
//   Alert,
//   Switch,
// } from 'react-native';
// import { useLocalSearchParams, useRouter } from 'expo-router';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Ionicons } from '@expo/vector-icons';
// import { useAuth } from '../../contexts/AuthContext';
// import { supabase } from '../../lib/supabase';
// import { Todo } from '../../types/todo';
// import { formatLocalDate } from '../../components/DateSelector';
// import { CustomInput } from '../../components/ui/CustomInput';
// import { CustomButton } from '../../components/ui/CustomButton';
// import { DatePickerModal } from '../../components/DatePickerModal';
// import { Loading } from '../../components/ui/Loading';
// import Colors from '../../constants/colors';

// export default function EditTodoScreen() {
//   const { id } = useLocalSearchParams<{ id: string }>();
//   const router = useRouter();
//   const { user } = useAuth();

//   const [loadingInitial, setLoadingInitial] = useState(true);
//   const [saving, setSaving] = useState(false);
//   const [deleting, setDeleting] = useState(false);

//   const [title, setTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [date, setDate] = useState<string>(formatLocalDate(new Date()));
//   const [isDone, setIsDone] = useState(false);
//   const [titleError, setTitleError] = useState<string | null>(null);

//   // Fetch single todo by ID
//   useEffect(() => {
//     const fetchTodoDetails = async () => {
//       if (!id || !user) return;
//       try {
//         const { data, error } = await supabase
//           .from('todos')
//           .select('*')
//           .eq('id', id)
//           .eq('user_id', user.id)
//           .single();

//         if (error || !data) {
//           console.error('Error fetching todo details:', error?.message);
//           Alert.alert('Error', 'Unable to find or load the requested task.', [
//             { text: 'Go Back', onPress: () => router.back() },
//           ]);
//         } else {
//           const item = data as Todo;
//           setTitle(item.title);
//           setDescription(item.description || '');
//           setDate(item.date);
//           setIsDone(item.is_done);
//         }
//       } catch (err) {
//         console.error('Unexpected error loading todo:', err);
//       } finally {
//         setLoadingInitial(false);
//       }
//     };

//     fetchTodoDetails();
//   }, [id, user?.id]);

//   const validate = () => {
//     setTitleError(null);
//     if (!title.trim()) {
//       setTitleError('Task title is required.');
//       return false;
//     }
//     return true;
//   };

//   const handleSaveChanges = async () => {
//     if (!validate()) return;
//     if (!id || !user) return;

//     setSaving(true);
//     try {
//       const { error } = await supabase
//         .from('todos')
//         .update({
//           title: title.trim(),
//           description: description.trim() || null,
//           date: date,
//           is_done: isDone,
//         })
//         .eq('id', id)
//         .eq('user_id', user.id);

//       if (error) {
//         console.error('Error updating todo:', error.message);
//         Alert.alert('Update Failed', error.message || 'Unable to update task.');
//       } else {
//         router.back();
//       }
//     } catch (err: any) {
//       console.error('Unexpected error saving changes:', err);
//       Alert.alert('Error', 'An unexpected error occurred while updating.');
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleDelete = () => {
//     Alert.alert(
//       'Delete Task',
//       'Are you sure you want to permanently delete this task? This action cannot be undone.',
//       [
//         { text: 'Cancel', style: 'cancel' },
//         {
//           text: 'Delete',
//           style: 'destructive',
//           onPress: async () => {
//             if (!id || !user) return;
//             setDeleting(true);
//             try {
//               const { error } = await supabase
//                 .from('todos')
//                 .delete()
//                 .eq('id', id)
//                 .eq('user_id', user.id);

//               if (error) {
//                 console.error('Error deleting todo:', error.message);
//                 Alert.alert('Delete Failed', error.message || 'Unable to delete task.');
//                 setDeleting(false);
//               } else {
//                 router.back();
//               }
//             } catch (err: any) {
//               console.error('Unexpected error deleting todo:', err);
//               Alert.alert('Error', 'An unexpected error occurred while deleting.');
//               setDeleting(false);
//             }
//           },
//         },
//       ]
//     );
//   };

//   if (loadingInitial) {
//     return (
//       <SafeAreaView style={styles.safeArea}>
//         <Loading fullScreen message="Loading task details..." />
//       </SafeAreaView>
//     );
//   }

//   return (
//     <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
//       <KeyboardAvoidingView
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//         style={styles.keyboardView}
//       >
//         {/* Header */}
//         <View style={styles.header}>
//           <TouchableOpacity
//             onPress={() => router.back()}
//             style={styles.backButton}
//             hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
//           >
//             <Ionicons name="arrow-back" size={24} color={Colors.primaryDark} />
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>Edit Todo</Text>
//           <TouchableOpacity
//             // onPress={handleDelete}
//             // style={styles.deleteHeaderButton}
//             // hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
//           >
//             {/* <Ionicons name="trash-outline" size={22} color={Colors.danger} /> */}
//           </TouchableOpacity>
//         </View>

//         <ScrollView
//           contentContainerStyle={styles.scrollContent}
//           keyboardShouldPersistTaps="handled"
//           showsVerticalScrollIndicator={false}
//         >
//           {/* Card Form */}
//           <View style={styles.card}>
//             <Text style={styles.sectionHeader}>Edit Information</Text>

//             <CustomInput
//               label="Todo Title *"
//               placeholder="Task title"
//               value={title}
//               onChangeText={(text) => {
//                 setTitle(text);
//                 if (titleError) setTitleError(null);
//               }}
//               error={titleError}
//               leftIcon="create-outline"
//             />

//             <CustomInput
//               label="Description or Notes"
//               placeholder="Add notes or description..."
//               value={description}
//               onChangeText={setDescription}
//               multiline
//               numberOfLines={4}
//               style={{ minHeight: 90 }}
//             />

//             <DatePickerModal
//               label="Scheduled Date *"
//               value={date}
//               onChange={setDate}
//             />

//             {/* Status Toggle Switch */}
//             <View style={styles.statusToggleContainer}>
//               <View style={styles.statusTextContainer}>
//                 <Text style={styles.statusLabel}>Completion Status</Text>
//                 <Text style={styles.statusSubLabel}>
//                   {isDone ? 'Marked as Completed' : 'Marked as Incomplete'}
//                 </Text>
//               </View>
//               <Switch
//                 value={isDone}
//                 onValueChange={setIsDone}
//                 trackColor={{ false: Colors.border, true: Colors.successBorder }}
//                 thumbColor={isDone ? Colors.success : '#FFFFFF'}
//               />
//             </View>

//             {/* Action Buttons */}
//             <CustomButton
//               title="Save Changes"
//               onPress={handleSaveChanges}
//               loading={saving}
//               disabled={deleting}
//               icon={<Ionicons name="checkmark-sharp" size={20} color={Colors.textWhite} />}
//               style={styles.saveButton}
//             />
            

//             <CustomButton
//               title="Delete Task"
//               variant="danger"
//               onPress={handleDelete}
//               loading={deleting}
//               disabled={saving}
//               icon={<Ionicons name="trash-outline" size={18} color={Colors.textWhite} />}
//               style={styles.deleteButton}
//             />
//           </View>
//         </ScrollView>
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safeArea: {
//     flex: 1,
//     backgroundColor: Colors.background,
//   },
//   keyboardView: {
//     flex: 1,
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 16,
//     paddingVertical: 14,
//     backgroundColor: Colors.card,
//     borderBottomWidth: 1,
//     borderBottomColor: Colors.border,
//   },
//   backButton: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: Colors.primarySoft,
//   },
//   deleteHeaderButton: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: Colors.dangerLight,
//   },
//   headerTitle: {
//     fontSize: 18,
//     fontWeight: '800',
//     color: Colors.primaryDark,
//   },
//   scrollContent: {
//     padding: 16,
//   },
//   card: {
//     backgroundColor: Colors.card,
//     borderRadius: 20,
//     padding: 20,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     shadowColor: Colors.primaryDark,
//     shadowOffset: { width: 0, height: 3 },
//     shadowOpacity: 0.06,
//     shadowRadius: 10,
//     elevation: 3,
//   },
//   sectionHeader: {
//     fontSize: 16,
//     fontWeight: '700',
//     color: Colors.primaryDark,
//     marginBottom: 16,
//   },
//   statusToggleContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     backgroundColor: Colors.primarySoft,
//     borderRadius: 14,
//     padding: 14,
//     marginBottom: 20,
//     borderWidth: 1,
//     borderColor: Colors.primaryBorder,
//   },
//   statusTextContainer: {
//     flex: 1,
//   },
//   statusLabel: {
//     fontSize: 15,
//     fontWeight: '700',
//     color: Colors.primaryDark,
//   },
//   statusSubLabel: {
//     fontSize: 12.5,
//     color: Colors.textSecondary,
//     marginTop: 2,
//   },
//   saveButton: {
//     marginBottom: 12,
//   },
//   deleteButton: {
//     backgroundColor: Colors.danger,
//   },
// });

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Alert,
  Switch,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../contexts/AuthContext';
import { formatLocalDate } from '../../components/DateSelector';
import { CustomInput } from '../../components/ui/CustomInput';
import { CustomButton } from '../../components/ui/CustomButton';
import { DatePickerModal } from '../../components/DatePickerModal';
import { Loading } from '../../components/ui/Loading';
import Colors from '../../constants/colors';

// 🟢 IMPORT ZUSTAND STORES
import { useTodoStore } from '../../store/useTodoStore';
import { useThemeStore } from '../../store/useThemeStore';

export default function EditTodoScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();

  // 🟢 Tarik state dan fungsi dari Zustand
  const { todos, updateTodo, removeTodo } = useTodoStore();
  const { isDarkMode } = useThemeStore();

  const [loadingInitial, setLoadingInitial] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState<string>(formatLocalDate(new Date()));
  const [isDone, setIsDone] = useState(false);
  const [titleError, setTitleError] = useState<string | null>(null);

  // 🟢 Ambil data langsung dari memori Zustand (Sangat Cepat!)
  useEffect(() => {
    if (!id) return;
    const existingTodo = todos.find((t) => t.id === id);

    if (existingTodo) {
      setTitle(existingTodo.title);
      setDescription(existingTodo.description || '');
      setDate(existingTodo.date || formatLocalDate(new Date()));
      setIsDone(existingTodo.is_done);
      setLoadingInitial(false);
    } else {
      Alert.alert('Error', 'Unable to find or load the requested task.', [
        { text: 'Go Back', onPress: () => router.back() },
      ]);
    }
  }, [id, todos]);

  const validate = () => {
    setTitleError(null);
    if (!title.trim()) {
      setTitleError('Task title is required.');
      return false;
    }
    return true;
  };

  const handleSaveChanges = async () => {
    if (!validate() || !id) return;
    setSaving(true);
    try {
      // 🟢 Panggil fungsi update di Zustand
      await updateTodo(id, {
        title: title.trim(),
        description: description.trim() || undefined,
        date,
        is_done: isDone
      });
      router.back();
    } catch (err) {
      console.error('Unexpected error saving changes:', err);
      Alert.alert('Error', 'An unexpected error occurred while updating.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to permanently delete this task? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            if (!id) return;
            setDeleting(true);
            try {
              // 🟢 Panggil fungsi hapus dari Zustand
              await removeTodo(id);
              router.back();
            } catch (err) {
              console.error('Unexpected error deleting todo:', err);
              Alert.alert('Error', 'An unexpected error occurred while deleting.');
              setDeleting(false);
            }
          },
        },
      ]
    );
  };

  // 🟢 Warna Dinamis untuk Dark Mode
  const bgColor = isDarkMode ? '#121212' : Colors.background;
  const cardColor = isDarkMode ? '#1E1E1E' : Colors.card;
  const textColor = isDarkMode ? '#ffffff' : Colors.primaryDark;
  const borderColor = isDarkMode ? '#333333' : Colors.border;
  const subTextColor = isDarkMode ? '#bbbbbb' : Colors.textSecondary;
  const statusBg = isDarkMode ? '#2A2A2A' : Colors.primarySoft;

  if (loadingInitial) {
    return (
      <SafeAreaView style={[styles.safeArea, { backgroundColor: bgColor }]}>
        <Loading fullScreen message="Loading task details..." />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: bgColor }]} edges={['top', 'left', 'right']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <View style={[styles.header, { backgroundColor: cardColor, borderBottomColor: borderColor }]}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={[styles.backButton, { backgroundColor: isDarkMode ? '#333' : Colors.primarySoft }]}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="arrow-back" size={24} color={textColor} />
          </TouchableOpacity>
          <Text style={[styles.headerTitle, { color: textColor }]}>Edit Todo</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
          <View style={[styles.card, { backgroundColor: cardColor, borderColor: borderColor }]}>
            <Text style={[styles.sectionHeader, { color: textColor }]}>Edit Information</Text>

            <CustomInput
              label="Todo Title *"
              placeholder="Task title"
              value={title}
              onChangeText={(text) => {
                setTitle(text);
                if (titleError) setTitleError(null);
              }}
              error={titleError}
              leftIcon="create-outline"
            />

            <CustomInput
              label="Description or Notes"
              placeholder="Add notes or description..."
              value={description}
              onChangeText={setDescription}
              multiline
              numberOfLines={4}
              style={{ minHeight: 90 }}
            />

            <DatePickerModal
              label="Scheduled Date *"
              value={date}
              onChange={setDate}
            />

            <View style={[styles.statusToggleContainer, { backgroundColor: statusBg, borderColor: borderColor }]}>
              <View style={styles.statusTextContainer}>
                <Text style={[styles.statusLabel, { color: textColor }]}>Completion Status</Text>
                <Text style={[styles.statusSubLabel, { color: subTextColor }]}>
                  {isDone ? 'Marked as Completed' : 'Marked as Incomplete'}
                </Text>
              </View>
              <Switch
                value={isDone}
                onValueChange={setIsDone}
                trackColor={{ false: borderColor, true: Colors.successBorder }}
                thumbColor={isDone ? Colors.success : '#FFFFFF'}
              />
            </View>

            <CustomButton
              title="Save Changes"
              onPress={handleSaveChanges}
              loading={saving}
              disabled={deleting}
              icon={<Ionicons name="checkmark-sharp" size={20} color={Colors.textWhite} />}
              style={styles.saveButton}
            />

            <CustomButton
              title="Delete Task"
              variant="danger"
              onPress={handleDelete}
              loading={deleting}
              disabled={saving}
              icon={<Ionicons name="trash-outline" size={18} color={Colors.textWhite} />}
              style={styles.deleteButton}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1 },
  keyboardView: { flex: 1 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, borderBottomWidth: 1 },
  backButton: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '800' },
  scrollContent: { padding: 16 },
  card: { borderRadius: 20, padding: 20, borderWidth: 1, shadowColor: '#000', shadowOffset: { width: 0, height: 3 }, shadowOpacity: 0.06, shadowRadius: 10, elevation: 3 },
  sectionHeader: { fontSize: 16, fontWeight: '700', marginBottom: 16 },
  statusToggleContainer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderRadius: 14, padding: 14, marginBottom: 20, borderWidth: 1 },
  statusTextContainer: { flex: 1 },
  statusLabel: { fontSize: 15, fontWeight: '700' },
  statusSubLabel: { fontSize: 12.5, marginTop: 2 },
  saveButton: { marginBottom: 12 },
  deleteButton: { backgroundColor: Colors.danger },
});