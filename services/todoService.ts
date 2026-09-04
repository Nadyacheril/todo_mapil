import { supabase } from '../lib/supabase';
import { Todo } from '../types/todo';

export const todoService = {
  getAll: async (userId: string) => {
    return await supabase
      .from('todos')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
  },
  create: async (newTodo: any) => {
    return await supabase
      .from('todos')
      .insert(newTodo)
      .select()
      .single();
  },
  update: async (id: string, payload: Partial<Todo>) => {
    return await supabase
      .from('todos')
      .update(payload)
      .eq('id', id);
  },
  remove: async (id: string) => {
    return await supabase
      .from('todos')
      .delete()
      .eq('id', id);
  }
};