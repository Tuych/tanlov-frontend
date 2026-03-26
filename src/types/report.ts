// src/types/report.ts
export type ReportStatus = 'pending' | 'reviewed' | 'rejected';
export type ReportTargetType = 'course' | 'user';

export interface CreateReportPayload {
  text: string;
  contact_info?: string;
  reported_course?: number | null;
  reported_user?: number | null;
}

export interface ReportResponse {
  id: number;
  text: string;
  contact_info: string;
  status: ReportStatus;
  status_display: string;
  admin_text: string | null;
  created_at: string;
  reported_course: number | null;
  reported_user: number | null;
  reported_course_name: string | null;
  reported_user_name: string | null;
}

export interface ReportValidationErrors {
  text?: string[];
  contact_info?: string[];
  non_field_errors?: string[];
  detail?: string; // 429 yoki 500 errorlar uchun
}

export interface ComplaintType {
  id: number;
  text: string;
  contact_info: string;
  status: ReportStatus;
  status_display: string;
  admin_text: string | null;
  created_at: string;
  reported_course: number | null;
  reported_user: number | null;
  reported_course_name: string | null;
  reported_user_name: string | null;
  reported_course_slug: string | null;
  reported_user_role: string | null;
  reported_profile_id: number | null;
}

export interface PaginatedComplaints {
  count: number;
  next: string | null;
  previous: string | null;
  results: ComplaintType[];
}
