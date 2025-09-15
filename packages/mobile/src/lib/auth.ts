import * as SecureStore from 'expo-secure-store';
import axios, { AxiosInstance } from 'axios';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8081/api';
const JWT_STORAGE_KEY = 'jwt_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role_id: number;
  locality_id: number;
}

interface AuthTokens {
  access_token: string;
  token_type: string;
  expires_in: number;
}

class AuthService {
  private api: AxiosInstance;
  private user: User | null = null;
  private tokens: AuthTokens | null = null;

  constructor() {
    this.api = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
    });

    // Interceptor para agregar token JWT
    this.api.interceptors.request.use(
      async (config) => {
        const token = await this.getStoredToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
      },
      (error) => Promise.reject(error)
    );

    // Interceptor para manejar refresh token
    this.api.interceptors.response.use(
      (response) => response,
      async (error) => {
        if (error.response?.status === 401) {
          // Token expirado, intentar refresh
          try {
            await this.refreshToken();
            // Reintentar la petición original
            const originalRequest = error.config;
            const token = await this.getStoredToken();
            originalRequest.headers.Authorization = `Bearer ${token}`;
            return this.api(originalRequest);
          } catch (refreshError) {
            // Refresh falló, logout
            await this.logout();
            throw refreshError;
          }
        }
        return Promise.reject(error);
      }
    );
  }

  async login(email: string, password: string): Promise<User> {
    try {
      const response = await this.api.post('/auth/mobile/login', {
        email,
        password,
      });

      const { user, token } = response.data;

      await this.storeTokens(token, null); // JWT no tiene refresh token separado
      this.user = user;
      this.tokens = { access_token: token, token_type: 'Bearer', expires_in: 3600 };

      return user;
    } catch (error) {
      throw new Error('Credenciales inválidas');
    }
  }

  async register(userData: {
    name: string;
    email: string;
    phone: string;
    password: string;
    locality_id: number;
    consent_whatsapp: boolean;
    consent_data_processing: boolean;
  }): Promise<User> {
    try {
      const response = await this.api.post('/auth/register', userData);
      const { user, token } = response.data;

      await this.storeTokens(token, null);
      this.user = user;

      return user;
    } catch (error: any) {
      if (error.response?.data?.errors) {
        throw new Error(Object.values(error.response.data.errors).flat().join(', '));
      }
      throw new Error('Error en el registro');
    }
  }

  async logout(): Promise<void> {
    try {
      await this.api.post('/auth/logout');
    } catch (error) {
      // Ignorar errores en logout
    } finally {
      await this.clearStoredTokens();
      this.user = null;
      this.tokens = null;
    }
  }

  async refreshToken(): Promise<void> {
    try {
      const response = await this.api.post('/auth/mobile/refresh');
      const { token } = response.data;

      await this.storeTokens(token, null);
      this.tokens = { access_token: token, token_type: 'Bearer', expires_in: 3600 };
    } catch (error) {
      throw new Error('No se pudo refrescar el token');
    }
  }

  async getCurrentUser(): Promise<User | null> {
    if (this.user) {
      return this.user;
    }

    const token = await this.getStoredToken();
    if (!token) {
      return null;
    }

    try {
      const response = await this.api.get('/user');
      this.user = response.data;
      return this.user;
    } catch (error) {
      await this.clearStoredTokens();
      return null;
    }
  }

  async getPoints(): Promise<{ current_points: number; user: User }> {
    const response = await this.api.get('/me/points');
    return response.data;
  }

  async getPointsLedger(): Promise<any[]> {
    const response = await this.api.get('/me/points/ledger');
    return response.data.data;
  }

  async redeemPoints(partnerId: number, points: number): Promise<any> {
    const response = await this.api.post('/redemptions', {
      partner_id: partnerId,
      points,
    });
    return response.data;
  }

  async getRedemptionsHistory(): Promise<any[]> {
    const response = await this.api.get('/redemptions');
    return response.data.data;
  }

  private async storeTokens(accessToken: string, refreshToken: string | null): Promise<void> {
    await SecureStore.setItemAsync(JWT_STORAGE_KEY, accessToken);
    if (refreshToken) {
      await SecureStore.setItemAsync(REFRESH_TOKEN_KEY, refreshToken);
    }
  }

  private async getStoredToken(): Promise<string | null> {
    try {
      return await SecureStore.getItemAsync(JWT_STORAGE_KEY);
    } catch {
      return null;
    }
  }

  private async clearStoredTokens(): Promise<void> {
    await SecureStore.deleteItemAsync(JWT_STORAGE_KEY);
    await SecureStore.deleteItemAsync(REFRESH_TOKEN_KEY);
  }

  isAuthenticated(): boolean {
    return this.user !== null && this.tokens !== null;
  }

  getUser(): User | null {
    return this.user;
  }
}

export const authService = new AuthService();
export type { User, AuthTokens };