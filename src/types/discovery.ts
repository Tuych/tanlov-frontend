// src/types/discovery.ts
import { DashboardCourse } from './course';

export interface CursorPaginatedResponse<T> {
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface DiscoveryCourse extends DashboardCourse {
  video?: string | null;
  regions?: string[];
  contacts_display?: Record<string, string>;
  author?: {
    id: number;
    full_name: string;
    role: 'TEACHER' | 'CENTER';
  };
}
