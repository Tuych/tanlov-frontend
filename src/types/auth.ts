// src/types/auth.ts
export interface RegisterStudentRequest {
  email: string;
  full_name: string;
}

export interface VerifyOtpRequest {
  email: string;
  otp: string;
}


export interface LoginInitiateRequest {
  email: string;
}

export interface AuthTokenResponse {
  refresh: string;
  access: string;
  role: 'STUDENT' | 'TEACHER' | 'ADMIN' | 'CENTER';
  full_name: string;
}

export interface MessageResponse {
  detail: string;
  email?: string;
}

export interface RegisterTeacherRequest {
  email: string;
  full_name: string;
  title: string;
  phone: string;
}

export interface ApiErrorResponse {
  detail?: string;
  email?: string[];
  phone?: string[];
  otp?: string;
  code?: string;
}

export interface RegisterCenterRequest {
  email: string;
  name: string;
  phone: string;
  address: string;
  center_type: 'education_center' | 'private_school' | 'university';
}

export interface ApiErrorResponse {
  detail?: string;
  email?: string[];
  phone?: string[];
  name?: string[];
  address?: string[];
  center_type?: string[];
  otp?: string;
  code?: string;
}

export interface UserData {
  id: number;
  email: string;
  full_name: string;
  role: 'STUDENT' | 'TEACHER' | 'CENTER' | 'ADMIN';
  phone?: string;
  profile_id?: number;
  avatar?: string | null;
}
