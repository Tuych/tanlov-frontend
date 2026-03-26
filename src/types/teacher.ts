import { UserData } from './auth';
import { Region, District } from './common';

export interface TeacherDocument {
  id: number;
  file: string;
  document_type: 'license' | 'certificate' | 'diploma' | 'other';
  title: string;
  status: 'pending' | 'approved' | 'rejected';
  rejection_reason?: string;
  created_at: string;
}

export interface TeacherProfile {
  id: number;
  full_name: string;
  email: string;
  phone: string | null;
  avatar: string | null;
  title: string;
  bio: string;
  experience_years: number;
  is_verified: boolean;
  documents: TeacherDocument[];
  contacts_display: {
    telegram?: string;
    instagram?: string;
    linkedin?: string;
    website?: string;
    whatsapp?: string;
    facebook?: string;
    youtube?: string;
    [key: string]: string | undefined;
  };
  address: string | null;
  region: { id: number; name: string } | null;
  district: { id: number; name: string } | null;
}

export interface UpdateTeacherProfileRequest {
  full_name: string;
  email: string;
  phone?: string;
  title?: string;
  bio?: string;
  experience_years?: number;

  telegram?: string;
  instagram?: string;
  linkedin?: string;
  website?: string;
  whatsapp?: string;
  facebook?: string;
  youtube?: string;
  avatar?: File | null;

  region_id?: number | null;
  district_id?: number | null;
  address?: string;
}

export interface TeacherPublicCourse {
  id: number;
  title: string;
  slug: string;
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

export interface ContactItem {
  id?: number;
  type: string;
  value: string;
  url?: string;
}

export interface PublicTeacherProfile {
  id: number;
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
