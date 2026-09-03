export interface Todo {
  id: string;
  user_id: string;
  title: string;
  description: string | null;
  date: string; // ISO date format: YYYY-MM-DD
  is_done: boolean;
  created_at: string;
}

export interface CreateTodoDTO {
  title: string;
  description?: string;
  date: string;
  is_done?: boolean;
}

export interface UpdateTodoDTO {
  title?: string;
  description?: string;
  date?: string;
  is_done?: boolean;
}

export interface TodoStats {
  total: number;
  completed: number;
  pending: number;
}
