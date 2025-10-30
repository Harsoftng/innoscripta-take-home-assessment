export interface User {
  id: number;
  name: string;
  email: string;
  created_at: string;
}

export interface Source {
  id: number;
  name: string;
  api_source: string;
  is_active: boolean;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface Author {
  id: number;
  name: string;
  slug: string;
}

export interface Article {
  id: number;
  title: string;
  description?: string;
  content?: string;
  url: string;
  image_url?: string;
  published_at: string;
  source: Source;
  category?: Category;
  author?: Author;
}


export interface PaginatedResponse<T> {
  data: T[];
  links: {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
  };
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface UserPreferences {
  sources: Source[];
  categories: Category[];
  authors: Author[];
}

export interface AuthResponse {
  user: User;
  token: string;
  token_type: string;
}

export interface ArticleFilters {
  search?: string;
  sources?: number[];
  categories?: number[];
  authors?: number[];
  from_date?: string;
  to_date?: string;
  page?: number;
  per_page?: number;
}
