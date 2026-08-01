import api from '@/api/axiosInstance';
import {
  RegisterStudentRequest,
  RegisterTeacherRequest,
  RegisterCenterRequest,
  VerifyOtpRequest,
  AuthTokenResponse,
  LoginInitiateRequest,
  MessageResponse,
  UserData,
  GoogleAuthRequest,
  GoogleAuthResponse,
} from '@/types/auth';

export const authService = {
  registerStudent: async (data: RegisterStudentRequest): Promise<MessageResponse> => {
    const response = await api.post<MessageResponse>('/users/register/student/', data);
    return response.data;
  },

  registerTeacher: async (data: RegisterTeacherRequest): Promise<MessageResponse> => {
    const response = await api.post<MessageResponse>('/users/register/teacher/', data);
    return response.data;
  },

  registerCenter: async (data: RegisterCenterRequest): Promise<MessageResponse> => {
    const response = await api.post<MessageResponse>('/users/register/center/', data);
    return response.data;
  },

  verifyOtp: async (data: VerifyOtpRequest): Promise<AuthTokenResponse> => {
    const response = await api.post<AuthTokenResponse>('/users/verify-otp/', data);
    return response.data;
  },

  loginInitiate: async (data: LoginInitiateRequest) => {
    const response = await api.post<MessageResponse>('/users/login/', data);
    return response.data;
  },

  loginVerify: async (data: VerifyOtpRequest) => {
    const response = await api.post<AuthTokenResponse>('/users/login/verify/', data);
    return response.data;
  },

  googleAuth: async (data: GoogleAuthRequest): Promise<GoogleAuthResponse> => {
    const response = await api.post<GoogleAuthResponse>('/users/auth/google/', data);
    return response.data;
  },

  logout: async () => {
    await api.post('/users/logout/');
  },

  getMe: async (): Promise<UserData> => {
    const response = await api.get<UserData>('/users/me/');
    return response.data;
  },
};
