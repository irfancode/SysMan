import React from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { 
  Cpu, 
  HardDrive, 
  Network, 
  Activity,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Settings
} from 'lucide-react'
import { useWebSocket } from '../../hooks/useWebSocket'
import { useSystemMetrics, useSystemInfo, useProcesses } from '../../hooks/useSystem'

const MetricCard: React.FC<{
  title: string
  value: string
  subtitle: string
  icon: React.ReactNode
  color: string
  trend?: string
  onClick?: () => void
}> = ({ title, value, subtitle, icon, color, trend, onClick }) => {
  const colorClasses: Record<string, { bg: string; text: string; border: string }> = {
    blue: { 
      bg: 'bg-accent-blue/10', 
      text: 'text-accent-blue',
      border: 'border-accent-blue/20'
    },
    green: { 
      bg: 'bg-accent-green/10', 
      text: 'text-accent-green',
      border: 'border-accent-green/20'
    },
    orange: { 
      bg: 'bg-accent-orange/10', 
      text: 'text-accent-orange',
      border: 'border-accent-orange/20'
    },
    purple: { 
      bg: 'bg-accent-purple/10', 
      text: 'text-accent-purple',
      border: 'border-accent-purple/20'
    },
    red: { 
      bg: 'bg-accent-red/10', 
      text: 'text-accent-red',
      border: 'border-accent-red/20'
    },
  }

  const colors = colorClasses[color] || colorClasses.blue

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`glass-card p-6 cursor-pointer transition-all duration-300 hover:shadow-xl border-2 ${colors.border} group`}
    >
      <div className="flex items-start justify-between">
        <div className={`p-3 rounded-xl ${colors.bg} transition-transform group-hover:scale-110`}>
          <div className={colors.text}>
            {icon}
          </div>
        </div>
        {trend && (
          <div className="flex items-center gap-1 text-sm">
            <ArrowUpRight className="w-4 h-4 text-accent-green" />
            <span className="text-accent-green font-medium">{trend}</span>
          </div>
        )}
      </div>
      <div className="mt-4">
        <p className="text-sm text-text-secondary dark:text-text-dark-secondary">
          {title}
        </p>
        <p className="text-3xl font-bold text-text-primary dark:text-text-dark-primary mt-1">
          {value}
        </p>
        <p className="text-xs text-text-tertiary dark:text-text-dark-tertiary mt-1">
          {subtitle}
        </p>
      </div>
      
      {/* Progress bar */}
      <div className="mt-4 h-2 bg-background-tertiary dark:bg-background-dark-tertiary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: value }}
          className={`h-full rounded-full ${colors.bg.replace('/10', '')}`}
          transition={{ duration: 1, ease: 'easeOut' }}
        />
      </div>
    </motion.div>
  )
}

const DashboardPage: React.FC = () => {
  const { t } = useTranslation()
  const { isConnected, metrics: wsMetrics } = useWebSocket()
  const { data: apiMetrics, isLoading: metricsLoading } = useSystemMetrics()
  const { data: systemInfo } = useSystemInfo()
  const { data: processes } = useProcesses()

  // Use WebSocket metrics if available, otherwise fall back to API metrics
  const metrics = wsMetrics || apiMetrics

  const stats = [
    {
      title: t('dashboard.cpu'),
      value: metrics?.cpu ? `${metrics.cpu}%` : '0%',
      subtitle: `${systemInfo?.cpu?.count || 4} cores`,
      icon: <Cpu className="w-6 h-6" />,
      color: metrics?.cpu > 80 ? 'red' : 'blue',
      trend: '+2%'
    },
    {
      title: t('dashboard.memory'),
      value: metrics?.memory ? `${metrics.memory}%` : '0%',
      subtitle: 'of 16 GB',
      icon: <Activity className="w-6 h-6" />,
      color: metrics?.memory > 80 ? 'red' : 'green',
      trend: '-5%'
    },
    {
      title: t('dashboard.disk'),
      value: metrics?.disk ? `${metrics.disk}%` : '0%',
      subtitle: 'of 512 GB',
      icon: <HardDrive className="w-6 h-6" />,
      color: metrics?.disk > 80 ? 'red' : 'orange',
      trend: '+1%'
    },
    {
      title: t('dashboard.network'),
      value: metrics?.network ? `${(metrics.network.bytes_recv / 1024 / 1024).toFixed(1)} MB/s` : '0 MB/s',
      subtitle: 'Download',
      icon: <Network className="w-6 h-6" />,
      color: 'purple',
      trend: '+12%'
    },
  ]

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary dark:text-text-dark-primary">
            {t('dashboard.title')}
          </h1>
          <p className="text-text-secondary dark:text-text-dark-secondary mt-1">
            {t('dashboard.overview')}
          </p>
        </div>
        <div className="flex items-center gap-4">
          {/* Connection Status */}
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${
            isConnected 
              ? 'bg-accent-green/10 text-accent-green' 
              : 'bg-accent-red/10 text-accent-red'
          }`}>
            <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-accent-green animate-pulse' : 'bg-accent-red'}`} />
            <span className="text-sm font-medium">
              {isConnected ? 'Live' : 'Disconnected'}
            </span>
          </div>
          
          {/* System Health */}
          <div className="flex items-center gap-2 px-4 py-2 bg-accent-green/10 rounded-full">
            <CheckCircle2 className="w-5 h-5 text-accent-green" />
            <span className="text-sm font-medium text-accent-green">
              {t('dashboard.healthy')}
            </span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <MetricCard
            key={stat.title}
            {...stat}
          />
        ))}
      </div>

      {/* System Info & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* System Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6 lg:col-span-1"
        >
          <h2 className="text-lg font-semibold text-text-primary dark:text-text-dark-primary mb-4">
            System Information
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-white/5">
              <span className="text-text-secondary dark:text-text-dark-secondary">Hostname</span>
              <span className="font-medium text-text-primary dark:text-text-dark-primary">
                {systemInfo?.hostname || 'Unknown'}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-white/5">
              <span className="text-text-secondary dark:text-text-dark-secondary">OS</span>
              <span className="font-medium text-text-primary dark:text-text-dark-primary">
                {systemInfo?.platform || 'Linux'}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-white/5">
              <span className="text-text-secondary dark:text-text-dark-secondary">Kernel</span>
              <span className="font-medium text-text-primary dark:text-text-dark-primary">
                {systemInfo?.platform_release || 'Unknown'}
              </span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-100 dark:border-white/5">
              <span className="text-text-secondary dark:text-text-dark-secondary">Architecture</span>
              <span className="font-medium text-text-primary dark:text-text-dark-primary">
                {systemInfo?.architecture || 'x86_64'}
              </span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-text-secondary dark:text-text-dark-secondary">Uptime</span>
              <span className="font-medium text-text-primary dark:text-text-dark-primary">
                {systemInfo?.uptime || 'Unknown'}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6 lg:col-span-2"
        >
          <h2 className="text-lg font-semibold text-text-primary dark:text-text-dark-primary mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: RefreshCw, label: 'Update System', color: 'blue', action: () => {} },
              { icon: Settings, label: 'Services', color: 'green', action: () => {} },
              { icon: HardDrive, label: 'Disk Cleanup', color: 'orange', action: () => {} },
              { icon: AlertCircle, label: 'View Logs', color: 'purple', action: () => {} },
            ].map((action, index) => (
              <motion.button
                key={action.label}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={action.action}
                className="flex flex-col items-center gap-3 p-4 rounded-xl bg-background-secondary dark:bg-background-dark-secondary hover:bg-background-tertiary dark:hover:bg-background-dark-tertiary transition-colors"
              >
                <div className={`p-3 rounded-xl bg-accent-${action.color}/10`}>
                  <action.icon className={`w-6 h-6 text-accent-${action.color}`} />
                </div>
                <span className="text-sm font-medium text-text-primary dark:text-text-dark-primary">
                  {action.label}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Top Processes */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="glass-card p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary dark:text-text-dark-primary">
            {t('dashboard.topProcesses')}
          </h2>
          <button className="text-sm text-accent-blue hover:text-accent-blue/80">
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-text-secondary dark:text-text-dark-secondary border-b border-gray-200 dark:border-white/10">
                <th className="pb-3 font-medium">Process</th>
                <th className="pb-3 font-medium">PID</th>
                <th className="pb-3 font-medium">CPU</th>
                <th className="pb-3 font-medium">Memory</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {processes?.slice(0, 10).map((process: any) => (
                <tr 
                  key={process.pid}
                  className="border-b border-gray-100 dark:border-white/5 last:border-0 hover:bg-background-tertiary/30 dark:hover:bg-background-dark-tertiary/30 transition-colors"
                >
                  <td className="py-3 text-text-primary dark:text-text-dark-primary font-medium">
                    {process.name}
                  </td>
                  <td className="py-3 text-text-secondary dark:text-text-dark-secondary">
                    {process.pid}
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-2 bg-background-tertiary dark:bg-background-dark-tertiary rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-accent-blue rounded-full"
                          style={{ width: `${Math.min(process.cpu_percent || 0, 100)}%` }}
                        />
                      </div>
                      <span className="text-text-secondary dark:text-text-dark-secondary">
                        {process.cpu_percent?.toFixed(1)}%
                      </span>
                    </div>
                  </td>
                  <td className="py-3 text-text-secondary dark:text-text-dark-secondary">
                    {process.memory_percent?.toFixed(1)}%
                  </td>
                  <td className="py-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-accent-green/10 text-accent-green">
                      {process.status}
                    </span>
                  </td>
                </tr>
              )) || (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-text-tertiary dark:text-text-dark-tertiary">
                    No process data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default DashboardPage
