import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Settings as SettingsIcon, Moon, Sun, Globe, Bell, Shield } from 'lucide-react'
import { useThemeStore } from '../../store/themeStore'

const SettingsPage: React.FC = () => {
  const { t, i18n } = useTranslation()
  const { theme, setTheme } = useThemeStore()

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
    { code: 'de', name: 'Deutsch' },
    { code: 'zh', name: '中文' },
    { code: 'ja', name: '日本語' },
  ]

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="p-3 bg-accent-blue/10 rounded-xl">
          <SettingsIcon className="w-8 h-8 text-accent-blue" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-text-primary dark:text-text-dark-primary">
            {t('settings.title')}
          </h1>
          <p className="text-text-secondary dark:text-text-dark-secondary">
            Manage your preferences
          </p>
        </div>
      </div>

      {/* Settings Sections */}
      <div className="space-y-6">
        {/* Appearance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-accent-purple/10 rounded-lg">
              {theme === 'dark' ? (
                <Moon className="w-5 h-5 text-accent-purple" />
              ) : (
                <Sun className="w-5 h-5 text-accent-purple" />
              )}
            </div>
            <h2 className="text-lg font-semibold text-text-primary dark:text-text-dark-primary">
              {t('settings.appearance')}
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary dark:text-text-dark-secondary mb-2">
                {t('settings.theme.title')}
              </label>
              <div className="flex gap-3">
                {(['light', 'dark', 'system'] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTheme(t)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      theme === t
                        ? 'bg-accent-blue text-white'
                        : 'bg-background-tertiary dark:bg-background-dark-tertiary text-text-primary dark:text-text-dark-primary hover:bg-background-tertiary/80'
                    }`}
                  >
                    {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Language */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-accent-green/10 rounded-lg">
              <Globe className="w-5 h-5 text-accent-green" />
            </div>
            <h2 className="text-lg font-semibold text-text-primary dark:text-text-dark-primary">
              {t('settings.language')}
            </h2>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-secondary dark:text-text-dark-secondary mb-2">
              {t('settings.languageSelect')}
            </label>
            <select
              value={i18n.language}
              onChange={(e) => changeLanguage(e.target.value)}
              className="input-field"
            >
              {languages.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.name}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-accent-orange/10 rounded-lg">
              <Bell className="w-5 h-5 text-accent-orange" />
            </div>
            <h2 className="text-lg font-semibold text-text-primary dark:text-text-dark-primary">
              {t('settings.notifications.title')}
            </h2>
          </div>

          <div className="space-y-4">
            {[
              { key: 'desktop', label: t('settings.notifications.desktop') },
              { key: 'email', label: t('settings.notifications.email') },
              { key: 'updates', label: t('settings.notifications.updates') },
              { key: 'errors', label: t('settings.notifications.errors') },
            ].map((item) => (
              <label key={item.key} className="flex items-center justify-between p-3 bg-background-secondary dark:bg-background-dark-secondary rounded-lg cursor-pointer">
                <span className="text-text-primary dark:text-text-dark-primary">{item.label}</span>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 rounded border-gray-300 text-accent-blue focus:ring-accent-blue"
                />
              </label>
            ))}
          </div>
        </motion.div>

        {/* Security */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-accent-red/10 rounded-lg">
              <Shield className="w-5 h-5 text-accent-red" />
            </div>
            <h2 className="text-lg font-semibold text-text-primary dark:text-text-dark-primary">
              Security
            </h2>
          </div>

          <div className="space-y-4">
            <label className="flex items-center justify-between p-3 bg-background-secondary dark:bg-background-dark-secondary rounded-lg cursor-pointer">
              <span className="text-text-primary dark:text-text-dark-primary">Two-factor authentication</span>
              <span className="text-sm text-text-tertiary">Coming soon</span>
            </label>
            <label className="flex items-center justify-between p-3 bg-background-secondary dark:bg-background-dark-secondary rounded-lg cursor-pointer">
              <span className="text-text-primary dark:text-text-dark-primary">Session timeout</span>
              <span className="text-sm text-accent-blue">30 minutes</span>
            </label>
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}

export default SettingsPage
