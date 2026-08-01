export interface SearchCourseAuthor {
  id: number;
  full_name: string;
  role: string;
}

export interface SearchCourseItem {
  id: number;
  slug: string;
  title: string;
  author_name: string;
  image: string | null;
  video: string | null;
  author: SearchCourseAuthor;
  price: number;
  language: string[];
  location_type: string;
  regions: string[];
  districts: string[];
  tags: string[];
  view_count: number;
  like_count: number;
  comment_count: number;
  contacts_display?: Record<string, string>;
}

export interface SearchFacets {
  price?: Record<string, number>;
  language?: Record<string, number>;
  location_type?: Record<string, number>;
  regions?: Record<string, number>;
  districts?: Record<string, number>;
}
