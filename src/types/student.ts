export interface StudentProfileAPIResponse {
  id: number;
  full_name: string;
  email?: string;
  phone?: string;
  avatar: string | null;
  bio: string | null;
  birth_date: string | null;
  role?: string;

  telegram?: string;
  instagram?: string;
  linkedin?: string;
  whatsapp?: string;
  facebook?: string;
  contacts?: Record<string, string>;
  contacts_display?: Record<string, string>;
}

export interface SocialContact {
  id: string;
  platform: string;
  link: string;
}

export interface StudentProfile {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  role: string;
  avatar: string | null;
  bio: string | null;
  birth_date: string | null;
  contacts: SocialContact[];
}
