import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/authStore'
import { authService } from '@/services/authService'

// Layout Components
import Layout from '@/components/Layout'
import AuthLayout from '@/components/AuthLayout'

// Page Components
import HomePage from '@/pages/HomePage'
import LoginPage from '@/pages/LoginPage'
import RegisterPage from '@/pages/RegisterPage'
import DashboardPage from '@/pages/DashboardPage'
import ExamConfigPage from '@/pages/ExamConfigPage'
import ExamPage from '@/pages/ExamPage'
import ExamResultPage from '@/pages/ExamResultPage'
import ProfilePage from '@/pages/ProfilePage'
import AdminDashboardPage from '@/pages/AdminDashboardPage'
import AdminQuestionsPage from '@/pages/AdminQuestionsPage'
import AdminCategoriesPage from '@/pages/AdminCategoriesPage'

// Components
import ProtectedRoute from '@/components/ProtectedRoute'
import AdminRoute from '@/components/AdminRoute'
import LoadingSpinner from '@/components/LoadingSpinner'
import NotFoundPage from '@/pages/NotFoundPage'

function App() {
  const { isAuthenticated, isLoading, user, tokens, updateProfile, setLoading } = useAuthStore()

  useEffect(() => {
    const initializeAuth = async () => {
      if (isAuthenticated && tokens && !user) {
        try {
          // If we have tokens but no user data, fetch profile
          const profile = await authService.getProfile()
          updateProfile(profile)
        } catch (error) {
          console.error('Failed to fetch profile:', error)
          // Don't logout here as the API interceptor will handle token refresh
        } finally {
          setLoading(false)
        }
      } else {
        setLoading(false)
      }
    }

    initializeAuth()
  }, [isAuthenticated, tokens, user, updateProfile, setLoading])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
      </Route>

      {/* Auth Routes */}
      <Route element={<AuthLayout />}>
        <Route 
          path="/login" 
          element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginPage />
          } 
        />
        <Route 
          path="/register" 
          element={
            isAuthenticated ? <Navigate to="/dashboard" replace /> : <RegisterPage />
          } 
        />
      </Route>

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Layout />}>
          <Route index element={<DashboardPage />} />
        </Route>
        
        <Route path="/profile" element={<Layout />}>
          <Route index element={<ProfilePage />} />
        </Route>
        
        <Route path="/exam" element={<Layout />}>
          <Route path="config" element={<ExamConfigPage />} />
          <Route path=":examId" element={<ExamPage />} />
          <Route path=":examId/result" element={<ExamResultPage />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<Layout />}>
            <Route index element={<AdminDashboardPage />} />
            <Route path="questions" element={<AdminQuestionsPage />} />
            <Route path="categories" element={<AdminCategoriesPage />} />
          </Route>
        </Route>
      </Route>

      {/* Catch All Route */}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App