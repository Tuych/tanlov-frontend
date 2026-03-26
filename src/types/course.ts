// src/types/course.ts

export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  total_pages: number;
  results: T[];
}

export interface DashboardCourseMentor {
  id: number;
  full_name: string;
  title: string | null;
  avatar: string | null;
}

export interface DashboardCourse {
  id: number;
  slug: string;
  title: string;
  image: string | null;
  price: string | number | null;
  view_count: number;
  like_count: number;
  comment_count: number;
  status: 'pending' | 'approved' | 'rejected' | 'archived';
  status_display: string;
  location_type: 'online' | 'offline' | 'hybrid';
  location_type_display: string;
  listing_type: 'course' | 'center_promo';
  language?: string[];
  mentors?: DashboardCourseMentor[];
  created_at: string;
}

export interface Region {
  id: number;
  name: string;
  districts?: District[];
}

export interface District {
  id: number;
  name: string;
}

export interface SimpleTeacher {
  id: number;
  full_name: string;
  subject?: string;
}

export interface CourseFormData {
  title: string;
  description: string;
  price: string;
  location_type: 'online' | 'offline' | 'hybrid';
  advertisement_type: 'course' | 'center_promo';
  address: string;
  tags: string;
  language: string[];

  phone: string;
  telegram: string;
  instagram: string;
  whatsapp: string;
  linkedin: string;
  website: string;

  selected_regions: number[];
  selected_districts: number[];

  mentor_ids: number[];

  image: File | null;
  video: File | null;
}

export interface ApiValidationError {
  [key: string]: string[];
}

// Kursni tahrirlash uchun Backenddan keladigan ma'lumot
export interface CourseDetailResponse {
  id: number;
  slug: string;
  title: string;
  description: string;
  price: number | null;
  location_type: 'online' | 'offline' | 'hybrid';
  listing_type: 'course' | 'center_promo';
  address?: string;
  tags: string[]; // ["IT", "Math"]
  language: string[];

  // Bog'lanishlar (ID lar arrayi)
  region_ids: number[];
  district_ids: number[];
  mentor_ids: number[];

  // Media
  image?: string; // URL
  video?: string; // URL

  // Kontaktlar (Backend alohida ajratib beradi)
  phone?: string;
  telegram?: string;
  instagram?: string;
  whatsapp?: string;
  linkedin?: string;
  website?: string;
}

export interface CourseFormData {
  title: string;
  description: string;
  price: string;
  location_type: 'online' | 'offline' | 'hybrid';
  advertisement_type: 'course' | 'center_promo';
  address: string;
  tags: string; // Inputda vergul bilan yoziladi

  // Aloqa
  phone: string;
  telegram: string;
  instagram: string;
  whatsapp: string;
  linkedin: string;
  website: string;

  // ID lar
  selected_regions: number[];
  selected_districts: number[];
  instructor_id: string | number; // Selectda string bo'lib qolishi mumkin

  // Fayllar
  image: File | null;
  video: File | null;
}

export interface ValidationErrors {
  [key: string]: string[];
}

export interface FavoriteCourse {
  id: number;
  slug: string;
  title: string;
  image: string | null;
  price: number | null;
  location_type: string;
  location_type_display: string;
  language: string[];
  language_display: string[];
  view_count: number;
  comment_count: number;
  like_count: number;
  created_at: string;
}

// Paginatsiya uchun umumiy interfeys
export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
