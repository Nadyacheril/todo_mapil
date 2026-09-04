// import { supabase } from '../lib/supabase';

// export const authService = {
//   getSession: async () => {
//     return await supabase.auth.getSession();
//   },
//   onAuthStateChange: (callback: (event: string, session: any) => void) => {
//     return supabase.auth.onAuthStateChange(callback);
//   },
//   signIn: async (email: string, password: string) => {
//     return await supabase.auth.signInWithPassword({
//       email: email.trim(),
//       password,
//     });
//   },
//   signUp: async (email: string, password: string) => {
//     return await supabase.auth.signUp({
//       email: email.trim(),
//       password,
//     });
//   },
//   signOut: async () => {
//     return await supabase.auth.signOut();
//   }
// };

import { supabase } from '../lib/supabase';
import { AuthChangeEvent, Session } from '@supabase/supabase-js'; // 🟢 Tambahan import tipe data

export const authService = {
  getSession: async () => {
    return await supabase.auth.getSession();
  },

  // 🟢 Tipe datanya kita sesuaikan dengan permintaan Supabase
  onAuthStateChange: (callback: (event: AuthChangeEvent, session: Session | null) => void) => {
    return supabase.auth.onAuthStateChange(callback);
  },

  signIn: async (email: string, password: string) => {
    return await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
  },

  signUp: async (email: string, password: string) => {
    return await supabase.auth.signUp({
      email: email.trim(),
      password,
    });
  },

  signOut: async () => {
    return await supabase.auth.signOut();
  }
};