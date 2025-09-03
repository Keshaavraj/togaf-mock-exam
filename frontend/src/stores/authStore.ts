import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { User, AuthTokens, UserProfile } from '@/types'

interface AuthState {
  user: User | null
  tokens: AuthTokens | null
  profile: UserProfile | null
  isAuthenticated: boolean
  isLoading: boolean
}

interface AuthActions {
  login: (user: User, tokens: AuthTokens) => void
  logout: () => void
  updateTokens: (tokens: AuthTokens) => void
  updateProfile: (profile: UserProfile) => void
  setLoading: (loading: boolean) => void
  clearProfile: () => void
}

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set) => ({
      user: null,
      tokens: null,
      profile: null,
      isAuthenticated: false,
      isLoading: true,

      login: (user, tokens) =>
        set({
          user,
          tokens,
          isAuthenticated: true,
          isLoading: false,
        }),

      logout: () =>
        set({
          user: null,
          tokens: null,
          profile: null,
          isAuthenticated: false,
          isLoading: false,
        }),

      updateTokens: (tokens) =>
        set((state) => ({
          tokens,
          isAuthenticated: !!state.user,
        })),

      updateProfile: (profile) =>
        set({
          profile,
        }),

      setLoading: (isLoading) =>
        set({
          isLoading,
        }),

      clearProfile: () =>
        set({
          profile: null,
        }),
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
        tokens: state.tokens,
        isAuthenticated: state.isAuthenticated,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.isLoading = false
        }
      },
    }
  )
)