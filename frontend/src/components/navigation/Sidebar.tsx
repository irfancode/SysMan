import React from 'react'
import { useTranslation } from 'react-i18next'
import { NavLink, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Activity,
  HardDrive,
  Network,
  Users,
  Package,
  FileText,
  FolderOpen,
  Terminal,
  Settings,
  ChevronRight,
  Server
} from 'lucide-react'

interface MenuItem {
  path: string
  label: string
  icon: React.ReactNode
}

interface MenuSection {
  title: string
  items: MenuItem[]
}

const Sidebar: React.FC = () => {
  const { t } = useTranslation()
  const location = useLocation()

  const menuSections: MenuSection[] = [
    {
      title: t('navigation.overview'),
      items: [
        { path: '/dashboard', label: t('navigation.dashboard'), icon: <LayoutDashboard className="w-5 h-5" /> },
      ]
    },
    {
      title: t('navigation.system'),
      items: [
        { path: '/system/services', label: t('navigation.services'), icon: <Activity className="w-5 h-5" /> },
        { path: '/system/storage', label: t('navigation.storage'), icon: <HardDrive className="w-5 h-5" /> },
        { path: '/system/network', label: t('navigation.network'), icon: <Network className="w-5 h-5" /> },
        { path: '/system/users', label: t('navigation.users'), icon: <Users className="w-5 h-5" /> },
        { path: '/system/packages', label: t('navigation.packages'), icon: <Package className="w-5 h-5" /> },
        { path: '/system/logs', label: t('navigation.logs'), icon: <FileText className="w-5 h-5" /> },
      ]
    },
    {
      title: t('navigation.tools'),
      items: [
        { path: '/tools/files', label: t('navigation.fileManager'), icon: <FolderOpen className="w-5 h-5" /> },
        { path: '/tools/terminal', label: t('navigation.terminal'), icon: <Terminal className="w-5 h-5" /> },
      ]
    },
  ]

  return (
    <motion.aside
      initial={{ x: -280 }}
      animate={{ x: 0 }}
      className="w-64 h-screen glass-card border-r border-white/10 dark:border-white/5 flex flex-col sticky top-0"
    >
      {/* Logo */}
      <div className="p-6 border-b border-gray-200/50 dark:border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-accent-blue rounded-xl flex items-center justify-center shadow-lg">
            <Server className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-text-primary dark:text-text-dark-primary">
              {t('app.name')}
            </h1>
            <p className="text-xs text-text-secondary dark:text-text-dark-secondary">
              {t('app.tagline')}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-6">
        {menuSections.map((section, sectionIndex) => (
          <div key={section.title}>
            <h3 className="px-4 text-xs font-semibold text-text-tertiary dark:text-text-dark-tertiary uppercase tracking-wider mb-2">
              {section.title}
            </h3>
            <ul className="space-y-1">
              {section.items.map((item) => (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      `sidebar-item ${isActive ? 'active' : ''}`
                    }
                  >
                    {item.icon}
                    <span className="font-medium">{item.label}</span>
                    {location.pathname === item.path && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="ml-auto"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </motion.div>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom Actions */}
      <div className="p-4 border-t border-gray-200/50 dark:border-white/5">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `sidebar-item ${isActive ? 'active' : ''}`
          }
        >
          <Settings className="w-5 h-5" />
          <span className="font-medium">{t('navigation.settings')}</span>
        </NavLink>
      </div>
    </motion.aside>
  )
}

export default Sidebar
