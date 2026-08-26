// src/types/common.ts
export interface BaseDocumentInterface {
  id: number;
  title: string;
  file: string; // URL
  created_at?: string;
}

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface District {
  id: number | string;
  name: string;
}

export interface Region {
  id: number | string;
  name: string;
  districts?: District[];
}

export interface LandingStats {
  courses_count: number;
  teachers_count: number;
  centers_count: number;
  students_count: number;
  daily_avg_visitors: number;
}

export interface ErrorState {
  title: string;
  message: string;
}
