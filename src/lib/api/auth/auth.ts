import { getApiClient, apiHelpers } from '../config';
import {
  LoginRequest,
  LoginResponse,
  SignupRequest,
  SignupResponse,
  VerifyOtpRequest,
  VerifyOtpResponse,
  PasswordResetRequest,
  PasswordResetResponse,
  PasswordResetConfirmRequest,
  PasswordResetConfirmResponse,
  ApiError,
} from '../types';
import { AxiosError } from 'axios';

class AuthService {
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    try {
      const apiClient = await getApiClient();
      const response = await apiClient.post<LoginResponse>('/auth/login', credentials);

      // Store token and basic user info
      if (response.data.access_token) {
        await apiHelpers.saveToken(response.data.access_token);
        await apiHelpers.saveUserData({
          email: credentials.email,
          token_type: response.data.token_type,
        });
      }

      return response.data;
    } catch (error) {
      throw this.handleError(error as AxiosError);
    }
  }

  async signup(userData: SignupRequest): Promise<SignupResponse> {
    try {
      const apiClient = await getApiClient();
      const response = await apiClient.post<SignupResponse>('/auth/signup', userData);

      // Store user data for OTP verification
      await apiHelpers.saveUserData({
        email: userData.email,
        name: userData.name,
        father_name: userData.father_name,
      });

      return response.data;
    } catch (error) {
      throw this.handleError(error as AxiosError);
    }
  }

  async verifyOtp(otpData: VerifyOtpRequest): Promise<VerifyOtpResponse> {
    try {
      const apiClient = await getApiClient();
      const response = await apiClient.post<VerifyOtpResponse>('/auth/verify-otp', otpData);

      // Store token if provided after verification
      if (response.data.access_token) {
        await apiHelpers.saveToken(response.data.access_token);
      }

      return response.data;
    } catch (error) {
      throw this.handleError(error as AxiosError);
    }
  }

  async resendOtp(email: string): Promise<{ message: string }> {
    try {
      const apiClient = await getApiClient();
      const response = await apiClient.post<{ message: string }>('/auth/resend-otp', { email });
      return response.data;
    } catch (error) {
      throw this.handleError(error as AxiosError);
    }
  }

  async requestPasswordReset(data: PasswordResetRequest): Promise<PasswordResetResponse> {
    try {
      const apiClient = await getApiClient();
      const response = await apiClient.post<PasswordResetResponse>(
        '/auth/password-reset-request',
        data
      );
      return response.data;
    } catch (error) {
      throw this.handleError(error as AxiosError);
    }
  }

  async resetPassword(data: PasswordResetConfirmRequest): Promise<PasswordResetConfirmResponse> {
    try {
      const apiClient = await getApiClient();
      const response = await apiClient.post<PasswordResetConfirmResponse>(
        '/auth/password-reset',
        data
      );
      return response.data;
    } catch (error) {
      throw this.handleError(error as AxiosError);
    }
  }

  async logout(): Promise<void> {
    try {
      await apiHelpers.clearAuth();
    } catch (error) {
      console.error('Logout error:', error);
      throw error;
    }
  }

  async isAuthenticated(): Promise<boolean> {
    try {
      const token = await apiHelpers.getToken();
      return !!token;
    } catch (error) {
      return false;
    }
  }

  async getCurrentUser(): Promise<any | null> {
    try {
      return await apiHelpers.getUserData();
    } catch (error) {
      return null;
    }
  }

  private handleError(error: AxiosError): ApiError {
    if (error.response) {
      // Server responded with error status
      const data: any = error.response.data;

      return {
        message: data?.detail || data?.message || 'An error occurred',
        detail: data?.detail,
        validationErrors: data?.detail,
        status: error.response.status,
      };
    } else if (error.request) {
      // Request made but no response
      return {
        message: 'No response from server. Please check your connection.',
        status: 0,
      };
    } else {
      // Error in request setup
      return {
        message: error.message || 'An unexpected error occurred',
        status: 0,
      };
    }
  }
}

export const authService = new AuthService();
export default authService;
