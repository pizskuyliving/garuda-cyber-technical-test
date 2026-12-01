export type User = {
  id: number;
  name: string;
  email: string;
};

export type Post = {
  id: number;
  title: string;
  content: string;
  author: { id: number; name: string };
  is_owner: boolean;
  created_at: string;
  updated_at: string;
};

// Bentuk respons pagination dari Laravel API Resource collection
export type Paginated<T> = {
  data: T[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
    from: number | null;
    to: number | null;
  };
};

// Bentuk error dari Laravel (401/403/404 punya message, 422 punya errors)
export type ApiError = {
  message?: string;
  errors?: Record<string, string[]>;
};

// State form yang dikembalikan Server Action ke useActionState
export type FormState = {
  message?: string;
  errors?: Record<string, string[]>;
  values?: Record<string, string>;
};
