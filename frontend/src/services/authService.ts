import { api, handleApiError, getApiData } from './api'
import { 
  User, 
  UserProfile, 
  AuthTokens, 
  LoginCredentials, 
  RegisterData 
} from '@/types'

interface AuthResponse {
  message: string
  user: User
  tokens: AuthTokens
}

interface RefreshResponse {
  message: string
  tokens: AuthTokens
}

export const authService = {
  async register(data: RegisterData): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>('/auth/register', data)
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>('/auth/login', credentials)
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async refreshToken(refreshToken: string): Promise<RefreshResponse> {
    try {
      const response = await api.post<RefreshResponse>('/auth/refresh', {
        refreshToken,
      })
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async logout(refreshToken: string): Promise<void> {
    try {
      await api.post('/auth/logout', { refreshToken })
    } catch (error) {
      // Don't throw error on logout failure, just log it
      console.warn('Logout request failed:', handleApiError(error))
    }
  },

  async getProfile(): Promise<UserProfile> {
    try {
      const response = await api.get<UserProfile>('/auth/profile')
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },

  async updateProfile(data: {
    firstName?: string
    lastName?: string
  }): Promise<{ message: string; user: User }> {
    try {
      const response = await api.put<{ message: string; user: User }>(
        '/auth/profile',
        data
      )
      return getApiData(response)
    } catch (error) {
      throw new Error(handleApiError(error))
    }
  },
}