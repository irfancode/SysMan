// Placeholder pages for tools section
import React from 'react'
import { useTranslation } from 'react-i18next'
import { FolderOpen, Terminal } from 'lucide-react'

const PlaceholderPage: React.FC<{ title: string; icon: React.ReactNode }> = ({ title, icon }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-accent-purple/10 rounded-xl">
          {React.cloneElement(icon as React.ReactElement, { className: 'w-8 h-8 text-accent-purple' })}
        </div>
        <div>
          <h1 className="text-3xl font-bold text-text-primary dark:text-text-dark-primary">
            {title}
          </h1>
          <p className="text-text-secondary dark:text-text-dark-secondary">
            This feature is coming soon
          </p>
        </div>
      </div>

      <div className="glass-card p-12 text-center">
        <div className="w-24 h-24 bg-background-tertiary dark:bg-background-dark-tertiary rounded-full flex items-center justify-center mx-auto mb-6">
          {React.cloneElement(icon as React.ReactElement, { className: 'w-12 h-12 text-text-tertiary' })}
        </div>
        <h2 className="text-xl font-semibold text-text-primary dark:text-text-dark-primary mb-2">
          Under Development
        </h2>
        <p className="text-text-secondary dark:text-text-dark-secondary max-w-md mx-auto">
          This feature is currently being developed. Check back soon for updates!
        </p>
      </div>
    </div>
  )
}

export const FileManagerPage: React.FC = () => {
  const { t } = useTranslation()
  return <PlaceholderPage title={t('navigation.fileManager')} icon={<FolderOpen />} />
}

export const TerminalPage: React.FC = () => {
  const { t } = useTranslation()
  return <PlaceholderPage title={t('navigation.terminal')} icon={<Terminal />} />
}
