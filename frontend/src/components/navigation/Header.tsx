import React from 'react'
import { useTranslation } from 'react-i18next'
import { useAuthStore } from '../../store/authStore'
import { useThemeStore } from '../../store/themeStore'
import { Moon, Sun, Bell, User, LogOut } from 'lucide-react'

const Header: React.FC = () => {
  const { t } = useTranslation()
  const { user, logout } = useAuthStore()
  const { isDark, toggleTheme } = useThemeStore()

  const handleLogout = async () => {
    await logout()
  }

  return (
    <header className="h-16 glass-card border-b border-white/10 dark:border-white/5 px-6 flex items-center justify-between sticky top-0 z-10">
      {/* Left side - Breadcrumb or Title could go here */}
      <div />

      {/* Right side - Actions */}
      <div className="flex items-center gap-3">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-lg hover:bg-background-tertiary dark:hover:bg-background-dark-tertiary transition-colors"
          title={isDark ? t('settings.theme.light') : t('settings.theme.dark')}
        >
          {isDark ? (
            <Sun className="w-5 h-5 text-text-dark-primary" />
          ) : (
            <Moon className="w-5 h-5 text-text-primary" />
          )}
        </button>

        {/* Notifications */}
        <button className="p-2 rounded-lg hover:bg-background-tertiary dark:hover:bg-background-dark-tertiary transition-colors relative">
          <Bell className="w-5 h-5 text-text-secondary dark:text-text-dark-secondary" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-red rounded-full" />
        </button>

        {/* User Menu */}
        <div className="flex items-center gap-3 pl-3 border-l border-gray-200/50 dark:border-white/10">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium text-text-primary dark:text-text-dark-primary">
              {user?.username}
            </p>
            <p className="text-xs text-text-secondary dark:text-text-dark-secondary capitalize">
              {user?.role}
            </p>
          </div>
          <div className="w-9 h-9 bg-accent-blue/10 rounded-full flex items-center justify-center">
            <User className="w-5 h-5 text-accent-blue" />
          </div>
          <button
            onClick={handleLogout}
            className="p-2 rounded-lg hover:bg-accent-red/10 text-text-secondary dark:text-text-dark-secondary hover:text-accent-red transition-colors"
            title={t('navigation.logout')}
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
