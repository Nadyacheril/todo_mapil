import { create } from 'zustand';
import { todoService } from '../services/todoService'; // 🟢 Supabase diganti jadi todoService

export interface Todo {
  id: string; 
  user_id: string;
  title: string;
  description?: string; 
  date?: string;        
  is_done: boolean;
  created_at?: string;
}

interface TodoState {
  todos: Todo[];
  fetchTodos: (userId: string) => Promise<void>;
  addTodo: (title: string, userId: string, description?: string, date?: string) => Promise<void>;
  updateTodo: (id: string, updatedData: Partial<Todo>) => Promise<void>;
  toggleTodo: (id: string, currentStatus: boolean) => Promise<void>;
  removeTodo: (id: string) => Promise<void>;
}

export const useTodoStore = create<TodoState>((set) => ({
  todos: [],
  
  // READ
  fetchTodos: async (userId) => {
    // 🟢 Cukup panggil todoService
    const { data, error } = await todoService.getAll(userId);
      
    if (error) {
      console.error('Error fetching data:', error.message);
      return;
    }
    
    if (data) set({ todos: data as Todo[] });
  },

  // CREATE
  addTodo: async (title, userId, description, date) => {
    const newTodo: any = { 
      title: title, 
      is_done: false, 
      user_id: userId,
      description: description || null,
      date: date || null
    };
    
    // 🟢 Cukup panggil todoService
    const { data, error } = await todoService.create(newTodo);

    if (error) {
      console.error('Error adding data:', error.message);
      return;
    }

    if (data) set((state) => ({ todos: [data as Todo, ...state.todos] }));
  },

  // UPDATE (Edit Data dari Halaman Edit)
  updateTodo: async (id, updatedData) => {
    set((state) => ({
      todos: state.todos.map((t) => (t.id === id ? { ...t, ...updatedData } : t)),
    }));

    // 🟢 Cukup panggil todoService
    const { error } = await todoService.update(id, updatedData);

    if (error) console.error('Error updating data:', error.message);
  },

  // UPDATE (Toggle Status Centang)
  toggleTodo: async (id, currentStatus) => {
    set((state) => ({
      todos: state.todos.map((t) => t.id === id ? { ...t, is_done: !currentStatus } : t),
    }));

    // 🟢 Cukup panggil todoService
    const { error } = await todoService.update(id, { is_done: !currentStatus });
      
    if (error) console.error('Error updating data:', error.message);
  },

  // DELETE
  removeTodo: async (id) => {
    set((state) => ({
      todos: state.todos.filter((t) => t.id !== id),
    }));

    // 🟢 Cukup panggil todoService
    const { error } = await todoService.remove(id);
      
    if (error) console.error('Error deleting data:', error.message);
  },
}));