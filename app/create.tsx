// import React, { useState } from 'react';
// import {
//   View,
//   Text,
//   StyleSheet,
//   ScrollView,
//   KeyboardAvoidingView,
//   Platform,
//   TouchableOpacity,
//   Alert,
// }
// from 'react-native';
// import { useRouter } from 'expo-router';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { Ionicons } from '@expo/vector-icons';
// import { useAuth } from '../contexts/AuthContext';
// import { supabase } from '../lib/supabase';
// import { formatLocalDate } from '../components/DateSelector';
// import { CustomInput } from '../components/ui/CustomInput';
// import { CustomButton } from '../components/ui/CustomButton';
// import { DatePickerModal } from '../components/DatePickerModal';
// import Colors from '../constants/colors';

// export default function CreateTodoScreen() {
//   const router = useRouter();
//   const { user } = useAuth();

//   const [title, setTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [date, setDate] = useState<string>(formatLocalDate(new Date()));
//   const [loading, setLoading] = useState(false);
//   const [titleError, setTitleError] = useState<string | null>(null);

//   const validate = () => {
//     setTitleError(null);
//     if (!title.trim()) {
//       setTitleError('Task title is required.');
//       Alert.alert('Validation Error', 'Please enter a task title.');
//       return false;
//     }
//     return true;
//   };

//   const handleSave = async () => {
//     if (!validate()) return;
//     if (!user) {
//       Alert.alert('Error', 'You must be logged in to create a task.');
//       return;
//     }

//     setLoading(true);
//     try {
//       const { data, error } = await supabase
//         .from('todos')
//         .insert({
//           user_id: user.id,
//           title: title.trim(),
//           description: description.trim() || null,
//           date: date,
//           is_done: false,
//         })
//         .select();

//       if (error) {
//         console.error('Error creating todo:', error.message);
//         Alert.alert('Save Failed', error.message || 'Unable to save task to Supabase.');
//       } else {
//         // Success: Alert & navigate back to Home
//         Alert.alert('Success 🎉', 'Task has been successfully added!', [
//           { text: 'OK', onPress: () => router.replace('/') },
//         ]);
//       }
//     } catch (err: any) {
//       console.error('Unexpected error creating todo:', err);
//       Alert.alert('Error', 'An unexpected error occurred while saving.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
//       <KeyboardAvoidingView
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//         style={styles.keyboardView}
//       >
//         {/* Custom Header */}
//         <View style={styles.header}>
//           <TouchableOpacity
//             onPress={() => router.back()}
//             style={styles.backButton}
//             hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
//           >
//             <Ionicons name="arrow-back" size={24} color={Colors.primaryDark} />
//           </TouchableOpacity>
//           <Text style={styles.headerTitle}>New Todo</Text>
//           <View style={{ width: 40 }} />
//         </View>

//         <ScrollView
//           contentContainerStyle={styles.scrollContent}
//           keyboardShouldPersistTaps="handled"
//           showsVerticalScrollIndicator={false}
//         >
//           {/* Card Form */}
//           <View style={styles.card}>
//             <Text style={styles.sectionHeader}>Task Details</Text>

//             <CustomInput
//               label="Todo Title *"
//               placeholder="Add"
//               value={title}
//               onChangeText={(text) => {
//                 setTitle(text);
//                 if (titleError) setTitleError(null);
//               }}
//               error={titleError}
//               leftIcon="create-outline"
//               autoFocus
//             />

//             <CustomInput
//               label="Description or Notes"
//               placeholder="Add instructions..."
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

//             <CustomButton
//               title="Save Task"
//               onPress={handleSave}
//               loading={loading}
//               icon={<Ionicons name="checkmark-sharp" size={20} color={Colors.textWhite} />}
//               style={styles.saveButton}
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
//   saveButton: {
//     marginTop: 10,
//   },
// });


import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../contexts/AuthContext';
import { formatLocalDate } from '../components/DateSelector';
import { CustomInput } from '../components/ui/CustomInput';
import { CustomButton } from '../components/ui/CustomButton';
import { DatePickerModal } from '../components/DatePickerModal';
import Colors from '../constants/colors';

// 🟢 IMPORT ZUSTAND STORES
import { useTodoStore } from '../store/useTodoStore';
import { useThemeStore } from '../store/useThemeStore';

export default function CreateTodoScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { addTodo } = useTodoStore();

  // 🟢 Panggil state Tema
  const { isDarkMode } = useThemeStore();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState<string>(formatLocalDate(new Date()));
  const [loading, setLoading] = useState(false);
  const [titleError, setTitleError] = useState<string | null>(null);

  const validate = () => {
    setTitleError(null);
    if (!title.trim()) {
      setTitleError('Task title is required.');
      Alert.alert('Validation Error', 'Please enter a task title.');
      return false;
    }
    return true;
  };

  const handleSave = async () => {
    if (!validate()) return;
    if (!user) {
      Alert.alert('Error', 'You must be logged in to create a task.');
      return;
    }

    setLoading(true);
    try {
      await addTodo(title, user.id, description, date);
      Alert.alert('Success 🎉', 'Task has been successfully added!', [
        { text: 'OK', onPress: () => router.replace('/') },
      ]);
    } catch (err: any) {
      console.error('Unexpected error creating todo:', err);
      Alert.alert('Error', 'An unexpected error occurred while saving.');
    } finally {
      setLoading(false);
    }
  };

  // 🟢 Bikin variabel warna dinamis
  const bgColor = isDarkMode ? '#121212' : Colors.background;
  const cardColor = isDarkMode ? '#1E1E1E' : Colors.card;
  const textColor = isDarkMode ? '#ffffff' : Colors.primaryDark;
  const borderColor = isDarkMode ? '#333333' : Colors.border;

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
          <Text style={[styles.headerTitle, { color: textColor }]}>New Todo</Text>
          <View style={{ width: 40 }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.card, { backgroundColor: cardColor, borderColor: borderColor }]}>
            <Text style={[styles.sectionHeader, { color: textColor }]}>Task Details</Text>

            <CustomInput
              label="Todo Title *"
              placeholder="Add"
              value={title}
              onChangeText={(text) => {
                setTitle(text);
                if (titleError) setTitleError(null);
              }}
              error={titleError}
              leftIcon="create-outline"
              autoFocus
            />

            <CustomInput
              label="Description or Notes"
              placeholder="Add instructions..."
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

            <CustomButton
              title="Save Task"
              onPress={handleSave}
              loading={loading}
              icon={<Ionicons name="checkmark-sharp" size={20} color={Colors.textWhite} />}
              style={styles.saveButton}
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
  saveButton: { marginTop: 10 },
});