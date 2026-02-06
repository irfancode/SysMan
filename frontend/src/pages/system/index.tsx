// Placeholder pages for system section
import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { Activity, HardDrive, Network, Users, Package, FileText } from 'lucide-react'

const PlaceholderPage: React.FC<{ title: string; icon: React.ReactNode }> = ({ title, icon }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-4">
        <div className="p-3 bg-accent-blue/10 rounded-xl">
          {React.cloneElement(icon as React.ReactElement, { className: 'w-8 h-8 text-accent-blue' })}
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
    </motion.div>
  )
}

export const ServicesPage: React.FC = () => {
  const { t } = useTranslation()
  return <PlaceholderPage title={t('navigation.services')} icon={<Activity />} />
}

export const StoragePage: React.FC = () => {
  const { t } = useTranslation()
  return <PlaceholderPage title={t('navigation.storage')} icon={<HardDrive />} />
}

export const NetworkPage: React.FC = () => {
  const { t } = useTranslation()
  return <PlaceholderPage title={t('navigation.network')} icon={<Network />} />
}

export const UsersPage: React.FC = () => {
  const { t } = useTranslation()
  return <PlaceholderPage title={t('navigation.users')} icon={<Users />} />
}

export const PackagesPage: React.FC = () => {
  const { t } = useTranslation()
  return <PlaceholderPage title={t('navigation.packages')} icon={<Package />} />
}

export const LogsPage: React.FC = () => {
  const { t } = useTranslation()
  return <PlaceholderPage title={t('navigation.logs')} icon={<FileText />} />
}
