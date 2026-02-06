import React, { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { useThemeStore } from './store/themeStore'
import { useAuthStore } from './store/authStore'

// Layouts
import MainLayout from './components/layouts/MainLayout'
import AuthLayout from './components/layouts/AuthLayout'

// Pages
import LoginPage from './pages/auth/LoginPage'
import DashboardPage from './pages/dashboard/DashboardPage'
import { ServicesPage, StoragePage, NetworkPage, UsersPage, PackagesPage, LogsPage } from './pages/system'
import { FileManagerPage, TerminalPage } from './pages/tools'
import SettingsPage from './pages/settings/SettingsPage'

// Components
import ProtectedRoute from './components/auth/ProtectedRoute'
import LoadingScreen from './components/common/LoadingScreen'

function App() {
  const { theme, initializeTheme } = useThemeStore()
  const { checkAuth, isLoading } = useAuthStore()

  useEffect(() => {
    initializeTheme()
    checkAuth()
  }, [])

  if (isLoading) {
    return <LoadingScreen />
  }

  return (
    <div className={theme}>
      <div className="min-h-screen bg-background-primary dark:bg-background-dark-primary transition-colors duration-300">
        <Routes>
          {/* Auth Routes */}
          <Route element={<AuthLayout />}>
            <Route path="/login" element={<LoginPage />} />
          </Route>

          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              
              {/* System Routes */}
              <Route path="/system/services" element={<ServicesPage />} />
              <Route path="/system/storage" element={<StoragePage />} />
              <Route path="/system/network" element={<NetworkPage />} />
              <Route path="/system/users" element={<UsersPage />} />
              <Route path="/system/packages" element={<PackagesPage />} />
              <Route path="/system/logs" element={<LogsPage />} />
              
              {/* Tools Routes */}
              <Route path="/tools/files" element={<FileManagerPage />} />
              <Route path="/tools/terminal" element={<TerminalPage />} />
              
              {/* Settings */}
              <Route path="/settings" element={<SettingsPage />} />
            </Route>
          </Route>

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
