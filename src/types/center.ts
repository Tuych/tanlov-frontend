export interface RegionType {
  id: number;
  name: string;
  districts: DistrictType[];
}

export interface DistrictType {
  id: number;
  name: string;
}

export interface CenterDocument {
  id: number;
  file: string;
  title: string;
  document_type: 'license' | 'certificate' | 'diploma' | 'other';
}

export interface CenterProfile {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  center_type: string;
  description: string;
  address: string;
  logo: string | null;
  is_verified: boolean;
  documents: CenterDocument[];
  telegram?: string | null;
  instagram?: string | null;
  whatsapp?: string | null;
  facebook?: string | null;
  linkedin?: string | null;
  website?: string | null;
  youtube?: string | null;

  contacts_display: Record<string, string>;

  region: { id: number; name: string } | null;
  district: { id: number; name: string } | null;
}

export interface IAvailableTeacher {
  id: number;
  full_name: string;
  email: string;
  title: string | null;
}

export interface IPaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
  total_pages: number;
}

export interface ICenterTeacher {
  id: number;
  full_name: string;
  title: string | null;
  subject: string | null;
  avatar: string | null;
}
