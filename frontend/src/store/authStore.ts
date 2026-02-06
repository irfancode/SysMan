import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface User {
  id: string
  username: string
  email: string | null
  role: 'admin' | 'user'
  avatar: string | null
}

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
  accessToken: string | null
  refreshToken: string | null
  
  // Actions
  login: (username: string, password: string) => Promise<void>
  logout: () => Promise<void>
  refreshAccessToken: () => Promise<void>
  checkAuth: () => Promise<void>
  setUser: (user: User) => void
  setTokens: (accessToken: string, refreshToken: string) => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: true,
      accessToken: null,
      refreshToken: null,

      login: async (username: string, password: string) => {
        try {
          const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/login`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
          })

          if (!response.ok) {
            const error = await response.json()
            throw new Error(error.detail || 'Login failed')
          }

          const data = await response.json()
          
          set({
            user: data.user,
            isAuthenticated: true,
            accessToken: data.access_token,
            refreshToken: data.refresh_token,
          })
        } catch (error) {
          console.error('Login error:', error)
          throw error
        }
      },

      logout: async () => {
        try {
          const { accessToken } = get()
          
          if (accessToken) {
            await fetch(`${import.meta.env.VITE_API_URL}/api/auth/logout`, {
              method: 'POST',
              headers: {
                'Authorization': `Bearer ${accessToken}`,
              },
            })
          }
        } catch (error) {
          console.error('Logout error:', error)
        } finally {
          set({
            user: null,
            isAuthenticated: false,
            accessToken: null,
            refreshToken: null,
          })
        }
      },

      refreshAccessToken: async () => {
        try {
          const { refreshToken } = get()
          
          if (!refreshToken) {
            throw new Error('No refresh token')
          }

          const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/refresh`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({ refresh_token: refreshToken }),
          })

          if (!response.ok) {
            throw new Error('Token refresh failed')
          }

          const data = await response.json()
          
          set({
            accessToken: data.access_token,
            refreshToken: data.refresh_token,
          })
        } catch (error) {
          console.error('Token refresh error:', error)
          // Logout on refresh failure
          get().logout()
        }
      },

      checkAuth: async () => {
        try {
          const { accessToken, refreshAccessToken } = get()
          
          if (!accessToken) {
            set({ isLoading: false })
            return
          }

          // Try to get current user
          const response = await fetch(`${import.meta.env.VITE_API_URL}/api/auth/me`, {
            headers: {
              'Authorization': `Bearer ${accessToken}`,
            },
          })

          if (response.ok) {
            const user = await response.json()
            set({ user, isAuthenticated: true, isLoading: false })
          } else if (response.status === 401) {
            // Token expired, try to refresh
            await refreshAccessToken()
          } else {
            set({ isLoading: false })
          }
        } catch (error) {
          console.error('Auth check error:', error)
          set({ isLoading: false })
        }
      },

      setUser: (user) => set({ user }),
      
      setTokens: (accessToken, refreshToken) => 
        set({ accessToken, refreshToken }),
    }),
    {
      name: 'sysman-auth',
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
      }),
    }
  )
)
