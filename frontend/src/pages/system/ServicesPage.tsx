import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Activity,
  Play,
  Square,
  RotateCw,
  Power,
  PowerOff,
  Search,
  Filter,
  MoreVertical,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Clock
} from 'lucide-react'
import { useServices, useServiceActions } from '../../hooks/useSystem'
import toast from 'react-hot-toast'

interface Service {
  name: string
  description: string
  status: 'running' | 'stopped' | 'failed' | 'activating' | 'deactivating'
  enabled: boolean
  loaded: boolean
  pid?: number
  memory?: string
  cpu?: string
  uptime?: string
}

const ServicesPage: React.FC = () => {
  const { t } = useTranslation()
  const { data: services, isLoading, refetch } = useServices()
  const { startService, stopService, restartService, enableService, disableService } = useServiceActions()
  
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [selectedService, setSelectedService] = useState<Service | null>(null)

  // Filter services
  const filteredServices = services?.filter((service: Service) => {
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         service.description?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || service.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleStart = async (serviceName: string) => {
    try {
      await startService.mutateAsync(serviceName)
      toast.success(`Service ${serviceName} started successfully`)
      refetch()
    } catch (error) {
      toast.error(`Failed to start service ${serviceName}`)
    }
  }

  const handleStop = async (serviceName: string) => {
    try {
      await stopService.mutateAsync(serviceName)
      toast.success(`Service ${serviceName} stopped successfully`)
      refetch()
    } catch (error) {
      toast.error(`Failed to stop service ${serviceName}`)
    }
  }

  const handleRestart = async (serviceName: string) => {
    try {
      await restartService.mutateAsync(serviceName)
      toast.success(`Service ${serviceName} restarted successfully`)
      refetch()
    } catch (error) {
      toast.error(`Failed to restart service ${serviceName}`)
    }
  }

  const handleEnable = async (serviceName: string) => {
    try {
      await enableService.mutateAsync(serviceName)
      toast.success(`Service ${serviceName} enabled`)
      refetch()
    } catch (error) {
      toast.error(`Failed to enable service ${serviceName}`)
    }
  }

  const handleDisable = async (serviceName: string) => {
    try {
      await disableService.mutateAsync(serviceName)
      toast.success(`Service ${serviceName} disabled`)
      refetch()
    } catch (error) {
      toast.error(`Failed to disable service ${serviceName}`)
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'running':
        return <CheckCircle2 className="w-5 h-5 text-accent-green" />
      case 'stopped':
        return <XCircle className="w-5 h-5 text-text-tertiary" />
      case 'failed':
        return <AlertCircle className="w-5 h-5 text-accent-red" />
      case 'activating':
      case 'deactivating':
        return <RotateCw className="w-5 h-5 text-accent-blue animate-spin" />
      default:
        return <AlertCircle className="w-5 h-5 text-accent-orange" />
    }
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      running: 'bg-accent-green/10 text-accent-green',
      stopped: 'bg-text-tertiary/10 text-text-tertiary',
      failed: 'bg-accent-red/10 text-accent-red',
      activating: 'bg-accent-blue/10 text-accent-blue',
      deactivating: 'bg-accent-orange/10 text-accent-orange',
    }
    
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${styles[status as keyof typeof styles] || styles.stopped}`}>
        {getStatusIcon(status)}
        <span className="capitalize">{status}</span>
      </span>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary dark:text-text-dark-primary">
            {t('navigation.services')}
          </h1>
          <p className="text-text-secondary dark:text-text-dark-secondary mt-1">
            Manage systemd services
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => refetch()}
            className="btn-secondary flex items-center gap-2"
          >
            <RotateCw className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="glass-card p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-text-tertiary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search services..."
              className="input-field pl-10 w-full"
            />
          </div>
          
          {/* Status Filter */}
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-text-tertiary" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="input-field w-40"
            >
              <option value="all">All Status</option>
              <option value="running">Running</option>
              <option value="stopped">Stopped</option>
              <option value="failed">Failed</option>
              <option value="activating">Activating</option>
            </select>
          </div>
        </div>
      </div>

      {/* Services Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card overflow-hidden"
      >
        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="w-8 h-8 border-4 border-accent-blue/30 border-t-accent-blue rounded-full animate-spin" />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-left text-sm font-medium text-text-secondary dark:text-text-dark-secondary border-b border-gray-200 dark:border-white/10 bg-background-secondary/50 dark:bg-background-dark-secondary/50">
                  <th className="py-4 px-6">Service</th>
                  <th className="py-4 px-6">Status</th>
                  <th className="py-4 px-6">PID</th>
                  <th className="py-4 px-6">Memory</th>
                  <th className="py-4 px-6">Uptime</th>
                  <th className="py-4 px-6">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                <AnimatePresence>
                  {filteredServices?.map((service: Service, index: number) => (
                    <motion.tr
                      key={service.name}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.05 }}
                      className="hover:bg-background-tertiary/30 dark:hover:bg-background-dark-tertiary/30 transition-colors group"
                    >
                      <td className="py-4 px-6">
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-lg bg-accent-blue/10">
                            <Activity className="w-4 h-4 text-accent-blue" />
                          </div>
                          <div>
                            <p className="font-medium text-text-primary dark:text-text-dark-primary">
                              {service.name}
                            </p>
                            <p className="text-sm text-text-secondary dark:text-text-dark-secondary">
                              {service.description || 'No description'}
                            </p>
                            {service.enabled ? (
                              <span className="inline-flex items-center gap-1 text-xs text-accent-green mt-1">
                                <Power className="w-3 h-3" />
                                Enabled
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-xs text-text-tertiary mt-1">
                                <PowerOff className="w-3 h-3" />
                                Disabled
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        {getStatusBadge(service.status)}
                      </td>
                      <td className="py-4 px-6 text-text-secondary dark:text-text-dark-secondary">
                        {service.pid || '-'}
                      </td>
                      <td className="py-4 px-6 text-text-secondary dark:text-text-dark-secondary">
                        {service.memory || '-'}
                      </td>
                      <td className="py-4 px-6 text-text-secondary dark:text-text-dark-secondary">
                        {service.uptime || '-'}
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          {service.status === 'running' ? (
                            <>
                              <button
                                onClick={() => handleRestart(service.name)}
                                disabled={restartService.isPending}
                                className="p-2 rounded-lg hover:bg-accent-blue/10 text-text-secondary hover:text-accent-blue transition-colors"
                                title="Restart"
                              >
                                <RotateCw className={`w-4 h-4 ${restartService.isPending ? 'animate-spin' : ''}`} />
                              </button>
                              <button
                                onClick={() => handleStop(service.name)}
                                disabled={stopService.isPending}
                                className="p-2 rounded-lg hover:bg-accent-red/10 text-text-secondary hover:text-accent-red transition-colors"
                                title="Stop"
                              >
                                <Square className="w-4 h-4" />
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={() => handleStart(service.name)}
                              disabled={startService.isPending}
                              className="p-2 rounded-lg hover:bg-accent-green/10 text-text-secondary hover:text-accent-green transition-colors"
                              title="Start"
                            >
                              <Play className="w-4 h-4" />
                            </button>
                          )}
                          
                          {service.enabled ? (
                            <button
                              onClick={() => handleDisable(service.name)}
                              disabled={disableService.isPending}
                              className="p-2 rounded-lg hover:bg-accent-orange/10 text-text-secondary hover:text-accent-orange transition-colors"
                              title="Disable"
                            >
                              <PowerOff className="w-4 h-4" />
                            </button>
                          ) : (
                            <button
                              onClick={() => handleEnable(service.name)}
                              disabled={enableService.isPending}
                              className="p-2 rounded-lg hover:bg-accent-green/10 text-text-secondary hover:text-accent-green transition-colors"
                              title="Enable"
                            >
                              <Power className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
            
            {filteredServices?.length === 0 && (
              <div className="text-center py-12">
                <Activity className="w-12 h-12 text-text-tertiary mx-auto mb-4" />
                <p className="text-text-secondary dark:text-text-dark-secondary">
                  No services found matching your criteria
                </p>
              </div>
            )}
          </div>
        )}
      </motion.div>
    </motion.div>
  )
}

export default ServicesPage
