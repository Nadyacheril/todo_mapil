// import { create } from 'zustand';
// import { supabase } from '../lib/supabase'; // Pastikan path ini sesuai dengan file supabase.ts milikmu

// export interface Todo {
//   id: number;
//   user_id: string;
//   title: string;
//   is_done: boolean;
//   created_at?: string;
// }

// interface TodoState {
//   todos: Todo[];
//   fetchTodos: (userId: string) => Promise<void>;
//   addTodo: (title: string, userId: string) => Promise<void>;
//   toggleTodo: (id: number, currentStatus: boolean) => Promise<void>;
//   removeTodo: (id: number) => Promise<void>;
// }

// export const useTodoStore = create<TodoState>((set) => ({
//   todos: [],
  
//   // READ
//   fetchTodos: async (userId) => {
//     const { data, error } = await supabase
//       .from('todos') // Ubah 'todos' menjadi 'notes' jika tabel di Supabase kamu bernama 'notes'
//       .select('*')
//       .eq('user_id', userId)
//       .order('created_at', { ascending: false });
      
//     if (error) {
//       console.error('Error fetching data:', error.message);
//       return;
//     }
    
//     if (data) set({ todos: data as Todo[] });
//   },

//   // CREATE
//   addTodo: async (title, userId) => {
//     const newTodo = { title, is_done: false, user_id: userId };
    
//     const { data, error } = await supabase
//       .from('todos')
//       .insert(newTodo)
//       .select()
//       .single();

//     if (error) {
//       console.error('Error adding data:', error.message);
//       return;
//     }

//     if (data) set((state) => ({ todos: [data as Todo, ...state.todos] }));
//   },

//   // UPDATE (Toggle Status)
//   toggleTodo: async (id, currentStatus) => {
//     // Optimistic UI Update: Ubah di layar duluan agar aplikasi terasa sangat cepat
//     set((state) => ({
//       todos: state.todos.map((t) => t.id === id ? { ...t, is_done: !currentStatus } : t),
//     }));

//     // Baru update ke database di latar belakang
//     const { error } = await supabase
//       .from('todos')
//       .update({ is_done: !currentStatus })
//       .eq('id', id);
      
//     if (error) console.error('Error updating data:', error.message);
//   },

//   // DELETE
//   removeTodo: async (id) => {
//     // Optimistic UI Update
//     set((state) => ({
//       todos: state.todos.filter((t) => t.id !== id),
//     }));

//     const { error } = await supabase
//       .from('todos')
//       .delete()
//       .eq('id', id);
      
//     if (error) console.error('Error deleting data:', error.message);
//   },
// }));

// import { create } from 'zustand';
// import { supabase } from '../lib/supabase';

// export interface Todo {
//   id: string; // 🟢 Ubah ke string karena biasanya Supabase pakai UUID
//   user_id: string;
//   title: string;
//   description?: string; // 🟢 Tambahan untuk input deskripsi
//   date?: string;        // 🟢 Tambahan untuk input tanggal
//   is_done: boolean;
//   created_at?: string;
// }

// interface TodoState {
//   todos: Todo[];
//   fetchTodos: (userId: string) => Promise<void>;
//   // 🟢 Update parameter addTodo agar bisa menerima deskripsi dan tanggal
//   addTodo: (title: string, userId: string, description?: string, date?: string) => Promise<void>;
//   toggleTodo: (id: string, currentStatus: boolean) => Promise<void>;
//   removeTodo: (id: string) => Promise<void>;
// }

// export const useTodoStore = create<TodoState>((set) => ({
//   todos: [],
  
//   // READ
//   fetchTodos: async (userId) => {
//     const { data, error } = await supabase
//       .from('todos')
//       .select('*')
//       .eq('user_id', userId)
//       .order('created_at', { ascending: false });
      
//     if (error) {
//       console.error('Error fetching data:', error.message);
//       return;
//     }
    
//     if (data) set({ todos: data as Todo[] });
//   },

//   // CREATE
// // CREATE
//   addTodo: async (title, userId, description, date) => {
//     // 🟢 Tambahkan ": any" di sini agar TypeScript tidak cerewet
//     const newTodo: any = {
//       title: title,
//       is_done: false,
//       user_id: userId,
//       description: description || null,
//       date: date || null
//     };
    
//     const { data, error } = await supabase
//       .from('todos')
//       .insert(newTodo)
//       .select()
//       .single();

//     if (error) {
//       console.error('Error adding data:', error.message);
//       return;
//     }

//     if (data) set((state) => ({ todos: [data as Todo, ...state.todos] }));
//   },

//   // UPDATE (Toggle Status)
//   toggleTodo: async (id, currentStatus) => {
//     set((state) => ({
//       todos: state.todos.map((t) => t.id === id ? { ...t, is_done: !currentStatus } : t),
//     }));

//     const { error } = await supabase
//       .from('todos')
//       .update({ is_done: !currentStatus })
//       .eq('id', id);
      
//     if (error) console.error('Error updating data:', error.message);
//   },

//   // DELETE
//   removeTodo: async (id) => {
//     set((state) => ({
//       todos: state.todos.filter((t) => t.id !== id),
//     }));

//     const { error } = await supabase
//       .from('todos')
//       .delete()
//       .eq('id', id);
      
//     if (error) console.error('Error deleting data:', error.message);
//   },
// }));

import { create } from 'zustand';
import { supabase } from '../lib/supabase'; 

export interface Todo {
  id: string; // 🟢 Ubah ke string karena biasanya Supabase pakai UUID
  user_id: string;
  title: string;
  description?: string; // 🟢 Tambahan untuk input deskripsi
  date?: string;        // 🟢 Tambahan untuk input tanggal
  is_done: boolean;
  created_at?: string;
}

interface TodoState {
  todos: Todo[];
  fetchTodos: (userId: string) => Promise<void>;
  addTodo: (title: string, userId: string, description?: string, date?: string) => Promise<void>;
  
  // 🟢 Ini tambahannya untuk halaman Edit
  updateTodo: (id: string, updatedData: Partial<Todo>) => Promise<void>;
  
  toggleTodo: (id: string, currentStatus: boolean) => Promise<void>;
  removeTodo: (id: string) => Promise<void>;
}

export const useTodoStore = create<TodoState>((set) => ({
  todos: [],
  
  // READ
  fetchTodos: async (userId) => {
    const { data, error } = await supabase
      .from('todos') 
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
      
    if (error) {
      console.error('Error fetching data:', error.message);
      return;
    }
    
    if (data) set({ todos: data as Todo[] });
  },

  // CREATE
  addTodo: async (title, userId, description, date) => {
    // 🟢 Tambahkan ": any" di sini agar TypeScript tidak cerewet
    const newTodo: any = { 
      title: title, 
      is_done: false, 
      user_id: userId,
      description: description || null,
      date: date || null
    };
    
    const { data, error } = await supabase
      .from('todos')
      .insert(newTodo)
      .select()
      .single();

    if (error) {
      console.error('Error adding data:', error.message);
      return;
    }

    if (data) set((state) => ({ todos: [data as Todo, ...state.todos] }));
  },

  // 🟢 UPDATE (Edit Data dari Halaman Edit)
  updateTodo: async (id, updatedData) => {
    // Ubah di memori dulu biar aplikasi terasa instan
    set((state) => ({
      todos: state.todos.map((t) => (t.id === id ? { ...t, ...updatedData } : t)),
    }));

    // Simpan ke Supabase di background
    const { error } = await supabase
      .from('todos')
      .update(updatedData)
      .eq('id', id);

    if (error) console.error('Error updating data:', error.message);
  },

  // UPDATE (Toggle Status Centang)
  toggleTodo: async (id, currentStatus) => {
    set((state) => ({
      todos: state.todos.map((t) => t.id === id ? { ...t, is_done: !currentStatus } : t),
    }));

    const { error } = await supabase
      .from('todos')
      .update({ is_done: !currentStatus })
      .eq('id', id);
      
    if (error) console.error('Error updating data:', error.message);
  },

  // DELETE
  removeTodo: async (id) => {
    set((state) => ({
      todos: state.todos.filter((t) => t.id !== id),
    }));

    const { error } = await supabase
      .from('todos')
      .delete()
      .eq('id', id);
      
    if (error) console.error('Error deleting data:', error.message);
  },
}));