// src/types/public.ts
import { DashboardCourse } from './course';

export interface CenterDocument {
  id: number;
  title: string;
  file: string | null;
  type: 'license' | 'certificate' | 'diploma' | 'other';
}

export interface PublicCenterProfile {
  id: number;
  user_id: number;
  name: string;
  logo: string | null;
  center_type: string;
  center_type_display: string;
  description: string;
  address: string;
  region: string | null;
  district: string | null;
  is_verified: boolean;
  contacts: Record<string, string>;
  documents: CenterDocument[];
}

export interface CenterPublicTeacher {
  id: number;
  full_name: string;
  title: string | null;
  subject: string | null;
  avatar: string | null;
}

export interface TransformedContact {
  id: string;
  platform: string;
  value: string;
  link: string;
}

// src/types/public.ts

// Ijtimoiy tarmoqlar tipi
export interface ContactItem {
  id?: number;
  platform: string;
  value: string;
  link?: string;
}

// Ommaviy kurs tipi
export interface TeacherPublicCourse {
  id: number;
  title: string;
  slug: string;
  short_description: string;
  image: string | null;
  price: string | number | null;
  view_count: number;
  like_count: number;
  comment_count: number;
  location_type: 'online' | 'offline' | 'hybrid';
  location_type_display: string;
  language: string;
  created_at: string;
}

// O'qituvchining ommaviy profili
export interface PublicTeacherProfile {
  id: number;
  user_id: number;
  full_name: string;
  role: string;
  title: string;
  bio: string;
  experience_years: number;
  avatar: string | null;
  is_verified: boolean;
  contacts: ContactItem[];
  documents: {
    id: number;
    title: string;
    file: string;
    type: string;
  }[];
  region: string | null;
  district: string | null;
  address: string | null;
}

// src/types/public.ts

export interface SocialContact {
  id: string;
  platform: string;
  value: string; // <-- Shu maydonni qo'shdik
  link: string;
}

// Backenddan keladigan aniq javob (Read-Only public data)
export interface StudentPublicProfileAPIResponse {
  id: number;
  user_id: number;
  full_name: string;
  role: string;
  avatar: string | null;
  bio: string | null;
  birth_date: string | null;
  phone: string | null;
  contacts: Record<string, string>;
}

// Frontend UI ishlatadigan tozalanib olingan tip
export interface StudentPublicProfile {
  id: number;
  user_id: number;
  fullName: string;
  role: string;
  avatar: string | null;
  bio: string | null;
  birthDate: string | null;
  contacts: SocialContact[];
}
