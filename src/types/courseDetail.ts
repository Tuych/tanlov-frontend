export interface CourseDetailAuthor {
  id: number;
  profile_id: number | null;
  name: string;
  role: 'ADMIN' | 'STUDENT' | 'TEACHER' | 'CENTER';
  avatar: string | null;
}

export interface CourseDetailMentor {
  id: number;
  full_name: string;
  title: string | null;
  avatar: string | null;
}

export interface CourseDetailResponse {
  id: number;
  slug: string;
  title: string;
  short_description: string;
  description: string;
  price: number | null;
  language: string[];
  language_display: string[];
  image: string | null;
  video: string | null;
  location_type: 'online' | 'offline' | 'hybrid';
  location_type_display: string;
  listing_type: 'course' | 'center_promo';
  view_count: number;
  like_count: number;
  comment_count: number;
  author: CourseDetailAuthor;
  mentors: CourseDetailMentor[];
  tags: string[];
  regions: string[];
  districts: string[];
  address: string;
  contacts_display: Record<string, string>;
  created_at: string;
  updated_at: string;

  is_liked?: boolean;
  is_favorited?: boolean;
}
