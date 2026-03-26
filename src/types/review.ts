export type UserRole = 'ADMIN' | 'STUDENT' | 'TEACHER' | 'CENTER';

export interface ReviewUser {
  id: number;
  full_name: string;
  role: UserRole;
  profile_id: number | null;
}

export interface Review {
  id: number;
  user: ReviewUser;
  comment: string;
  parent: number | null;
  replies: Review[];
  created_at: string;
}

export interface PaginatedReviews {
  count: number;
  next: string | null;
  previous: string | null;
  results: Review[];
}
