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
  AlertCircle
} from 'lucide-react'

const DashboardPage: React.FC = () => {
  const { t } = useTranslation()

  const stats = [
    {
      title: t('dashboard.cpu'),
      value: '12%',
      subtitle: '4 cores',
      icon: <Cpu className="w-6 h-6" />,
      color: 'blue',
      trend: '+2%'
    },
    {
      title: t('dashboard.memory'),
      value: '4.2 GB',
      subtitle: 'of 16 GB',
      icon: <Activity className="w-6 h-6" />,
      color: 'green',
      trend: '-5%'
    },
    {
      title: t('dashboard.disk'),
      value: '127 GB',
      subtitle: 'of 512 GB',
      icon: <HardDrive className="w-6 h-6" />,
      color: 'orange',
      trend: '+1%'
    },
    {
      title: t('dashboard.network'),
      value: '2.4 MB/s',
      subtitle: 'Download',
      icon: <Network className="w-6 h-6" />,
      color: 'purple',
      trend: '+12%'
    },
  ]

  const colorClasses: Record<string, { bg: string; text: string }> = {
    blue: { bg: 'bg-accent-blue/10', text: 'text-accent-blue' },
    green: { bg: 'bg-accent-green/10', text: 'text-accent-green' },
    orange: { bg: 'bg-accent-orange/10', text: 'text-accent-orange' },
    purple: { bg: 'bg-accent-purple/10', text: 'text-accent-purple' },
  }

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
        <div className="flex items-center gap-2 px-4 py-2 bg-accent-green/10 rounded-full">
          <CheckCircle2 className="w-5 h-5 text-accent-green" />
          <span className="text-sm font-medium text-accent-green">
            {t('dashboard.healthy')}
          </span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="glass-card p-6 hover:shadow-lg transition-shadow cursor-pointer group"
          >
            <div className="flex items-start justify-between">
              <div className={`p-3 rounded-xl ${colorClasses[stat.color].bg}`}>
                <div className={colorClasses[stat.color].text}>
                  {stat.icon}
                </div>
              </div>
              <div className="flex items-center gap-1 text-sm">
                <ArrowUpRight className="w-4 h-4 text-accent-green" />
                <span className="text-accent-green font-medium">{stat.trend}</span>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-sm text-text-secondary dark:text-text-dark-secondary">
                {stat.title}
              </p>
              <p className="text-2xl font-bold text-text-primary dark:text-text-dark-primary mt-1">
                {stat.value}
              </p>
              <p className="text-xs text-text-tertiary dark:text-text-dark-tertiary mt-1">
                {stat.subtitle}
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* System Health & Updates */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Health */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-card p-6"
        >
          <h2 className="text-lg font-semibold text-text-primary dark:text-text-dark-primary mb-4">
            {t('dashboard.systemHealth')}
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-background-secondary dark:bg-background-dark-secondary rounded-lg">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent-green" />
                <span className="text-text-primary dark:text-text-dark-primary">System Services</span>
              </div>
              <span className="text-sm text-accent-green font-medium">All Running</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-background-secondary dark:bg-background-dark-secondary rounded-lg">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-accent-green" />
                <span className="text-text-primary dark:text-text-dark-primary">Network Connectivity</span>
              </div>
              <span className="text-sm text-accent-green font-medium">Connected</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-background-secondary dark:bg-background-dark-secondary rounded-lg">
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5 text-accent-orange" />
                <span className="text-text-primary dark:text-text-dark-primary">Disk Usage</span>
              </div>
              <span className="text-sm text-accent-orange font-medium">75% Used</span>
            </div>
          </div>
        </motion.div>

        {/* Updates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card p-6"
        >
          <h2 className="text-lg font-semibold text-text-primary dark:text-text-dark-primary mb-4">
            {t('dashboard.updatesAvailable')}
          </h2>
          <div className="text-center py-8">
            <CheckCircle2 className="w-12 h-12 text-accent-green mx-auto mb-3" />
            <p className="text-text-primary dark:text-text-dark-primary font-medium">
              {t('dashboard.noUpdates')}
            </p>
            <p className="text-sm text-text-secondary dark:text-text-dark-secondary mt-1">
              Last checked: 2 hours ago
            </p>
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
        <h2 className="text-lg font-semibold text-text-primary dark:text-text-dark-primary mb-4">
          {t('dashboard.topProcesses')}
        </h2>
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
              {[
                { name: 'chrome', pid: 1234, cpu: '12%', memory: '1.2 GB', status: 'Running' },
                { name: 'node', pid: 5678, cpu: '8%', memory: '512 MB', status: 'Running' },
                { name: 'python', pid: 9012, cpu: '5%', memory: '256 MB', status: 'Running' },
                { name: 'docker', pid: 3456, cpu: '3%', memory: '128 MB', status: 'Running' },
                { name: 'postgres', pid: 7890, cpu: '2%', memory: '64 MB', status: 'Running' },
              ].map((process, index) => (
                <tr 
                  key={process.pid}
                  className="border-b border-gray-100 dark:border-white/5 last:border-0 hover:bg-background-tertiary/30 dark:hover:bg-background-dark-tertiary/30 transition-colors"
                >
                  <td className="py-3 text-text-primary dark:text-text-dark-primary">{process.name}</td>
                  <td className="py-3 text-text-secondary dark:text-text-dark-secondary">{process.pid}</td>
                  <td className="py-3 text-text-secondary dark:text-text-dark-secondary">{process.cpu}</td>
                  <td className="py-3 text-text-secondary dark:text-text-dark-secondary">{process.memory}</td>
                  <td className="py-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-accent-green/10 text-accent-green">
                      {process.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default DashboardPage
