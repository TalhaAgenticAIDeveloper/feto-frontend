import axios, { AxiosInstance, AxiosRequestConfig, AxiosError, AxiosResponse } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEYS = {
  ACCESS_TOKEN: '@fetotrack/access_token',
  USER_DATA: '@fetotrack/user_data',
  REFRESH_TOKEN: '@fetotrack/refresh_token',
  BASE_URL: '@fetotrack/base_url',
} as const;

export { STORAGE_KEYS };

const DEFAULT_BASE_URL = process.env.EXPO_PUBLIC_BASE_URL;

export const getBaseUrl = async (): Promise<string> => {
  try {
    const storedUrl = await AsyncStorage.getItem(STORAGE_KEYS.BASE_URL);
    return storedUrl || DEFAULT_BASE_URL || '';
  } catch (error) {
    console.error('Error getting base URL:', error);
    return DEFAULT_BASE_URL || '';
  }
};

export const setBaseUrl = async (url: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.BASE_URL, url);
    // Reset the API client so it gets recreated with the new base URL
    apiClient = null;
    console.log('🔄 Base URL updated to:', url);
  } catch (error) {
    console.error('Error setting base URL:', error);
    throw error;
  }
};

// Force refresh the API client with new base URL
export const refreshApiClient = async (): Promise<void> => {
  apiClient = null;
  console.log('🔄 API client refreshed');
};

// Global function to update base URL and refresh client
export const updateBaseUrl = async (url: string): Promise<void> => {
  await setBaseUrl(url);
  await refreshApiClient();
  console.log('✅ Base URL updated and API client refreshed:', url);
};

// Test backend URL connectivity
export const testBackendConnection = async (): Promise<boolean> => {
  try {
    const apiClient = await getApiClient();
    const response = await apiClient.get('/', { timeout: 5000 });
    console.log('✅ Backend connection test successful');
    return response.status === 200;
  } catch (error) {
    console.error('❌ Backend connection test failed:', error);
    return false;
  }
};

let apiClient: AxiosInstance | null = null;

export const getApiClient = async (): Promise<AxiosInstance> => {
  if (!apiClient) {
    const baseURL = await getBaseUrl();
    console.log('🔗 Creating new API client with base URL:', baseURL);
    apiClient = axios.create({
      baseURL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
    });

    // Add interceptors
    apiClient.interceptors.request.use(
      async (config) => {
        try {
          // Get token from storage
          const token = await AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);

          // Add token to headers if it exists
          if (token && config.headers) {
            config.headers.Authorization = `Bearer ${token}`;
          }

          // Log full request details
          const fullUrl = `${config.baseURL}${config.url}`;
          console.log('🔗 Full URL:', fullUrl);

          return config;
        } catch (error) {
          console.error('Request interceptor error:', error);
          return config;
        }
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    apiClient.interceptors.response.use(
      (response: AxiosResponse) => {
        // Log successful response
        const fullUrl = `${response.config.baseURL}${response.config.url}`;
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('✅ API RESPONSE SUCCESS');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('🔗 URL:', fullUrl);
        console.log('📊 Status:', response.status);
        console.log('📦 Data:', JSON.stringify(response.data, null, 2));
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

        return response;
      },
      async (error: AxiosError) => {
        const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };

        // Log error response
        const fullUrl = error.config ? `${error.config.baseURL}${error.config.url}` : 'Unknown URL';
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('❌ API RESPONSE ERROR');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('🔗 URL:', fullUrl);
        console.log('📊 Status:', error.response?.status || 'No response');
        console.log('💬 Message:', error.message);
        console.log(
          '📦 Response Data:',
          error.response?.data ? JSON.stringify(error.response.data, null, 2) : 'No data'
        );
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;
          await AsyncStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
          await AsyncStorage.removeItem(STORAGE_KEYS.USER_DATA);
          return Promise.reject(error);
        }

        if (error.response?.status === 403) {
          const responseData: any = error.response.data;
          return Promise.reject({
            ...error,
            message: responseData?.detail || 'Email verification required',
          });
        }

        if (error.response?.status === 422) {
          const responseData: any = error.response.data;
          return Promise.reject({
            ...error,
            message: responseData?.detail || 'Validation error',
            validationErrors: responseData?.detail,
          });
        }

        if (!error.response) {
          return Promise.reject({
            ...error,
            message: 'Network error. Please check your connection.',
          });
        }

        return Promise.reject(error);
      }
    );
  }
  return apiClient;
};

export const apiHelpers = {
  async saveToken(token: string): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, token);
  },

  async getToken(): Promise<string | null> {
    return await AsyncStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  },

  async removeToken(): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
  },

  async saveUserData(userData: any): Promise<void> {
    await AsyncStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(userData));
  },

  async getUserData(): Promise<any | null> {
    const data = await AsyncStorage.getItem(STORAGE_KEYS.USER_DATA);
    return data ? JSON.parse(data) : null;
  },

  async clearAuth(): Promise<void> {
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.ACCESS_TOKEN,
      STORAGE_KEYS.USER_DATA,
      STORAGE_KEYS.REFRESH_TOKEN,
    ]);
  },
};

export default getApiClient;
