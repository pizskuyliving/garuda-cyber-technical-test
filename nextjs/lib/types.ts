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

export type ApiError = {
  message?: string;
  errors?: Record<string, string[]>;
};

export type FormState = {
  message?: string;
  errors?: Record<string, string[]>;
  values?: Record<string, string>;
};
