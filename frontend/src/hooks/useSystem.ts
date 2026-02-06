import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const api = axios.create({
  baseURL: `${API_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('sysman-auth')
  if (token) {
    try {
      const { accessToken } = JSON.parse(token)
      if (accessToken) {
        config.headers.Authorization = `Bearer ${accessToken}`
      }
    } catch (e) {
      console.error('Failed to parse auth token')
    }
  }
  return config
})

// System Metrics Hook
export function useSystemMetrics() {
  return useQuery({
    queryKey: ['system', 'metrics'],
    queryFn: async () => {
      const { data } = await api.get('/system/metrics')
      return data
    },
    refetchInterval: 5000, // Refetch every 5 seconds
  })
}

// System Info Hook
export function useSystemInfo() {
  return useQuery({
    queryKey: ['system', 'info'],
    queryFn: async () => {
      const { data } = await api.get('/system/info')
      return data
    },
  })
}

// Processes Hook
export function useProcesses() {
  return useQuery({
    queryKey: ['system', 'processes'],
    queryFn: async () => {
      const { data } = await api.get('/system/processes')
      return data
    },
    refetchInterval: 5000,
  })
}

// Services Hooks
export function useServices() {
  return useQuery({
    queryKey: ['services'],
    queryFn: async () => {
      const { data } = await api.get('/services/')
      return data
    },
    refetchInterval: 10000,
  })
}

export function useService(serviceName: string) {
  return useQuery({
    queryKey: ['services', serviceName],
    queryFn: async () => {
      const { data } = await api.get(`/services/${serviceName}`)
      return data
    },
    enabled: !!serviceName,
  })
}

export function useServiceActions() {
  const queryClient = useQueryClient()

  const startService = useMutation({
    mutationFn: async (serviceName: string) => {
      const { data } = await api.post(`/services/${serviceName}/start`)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] })
    },
  })

  const stopService = useMutation({
    mutationFn: async (serviceName: string) => {
      const { data } = await api.post(`/services/${serviceName}/stop`)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] })
    },
  })

  const restartService = useMutation({
    mutationFn: async (serviceName: string) => {
      const { data } = await api.post(`/services/${serviceName}/restart`)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] })
    },
  })

  const enableService = useMutation({
    mutationFn: async (serviceName: string) => {
      const { data } = await api.post(`/services/${serviceName}/enable`)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] })
    },
  })

  const disableService = useMutation({
    mutationFn: async (serviceName: string) => {
      const { data } = await api.post(`/services/${serviceName}/disable`)
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['services'] })
    },
  })

  return {
    startService,
    stopService,
    restartService,
    enableService,
    disableService,
  }
}

// Storage Hooks
export function useStorage() {
  return useQuery({
    queryKey: ['storage'],
    queryFn: async () => {
      const { data } = await api.get('/storage/')
      return data
    },
  })
}

export function useDisks() {
  return useQuery({
    queryKey: ['storage', 'disks'],
    queryFn: async () => {
      const { data } = await api.get('/storage/disks')
      return data
    },
  })
}

// Network Hooks
export function useNetworkInterfaces() {
  return useQuery({
    queryKey: ['network', 'interfaces'],
    queryFn: async () => {
      const { data } = await api.get('/network/interfaces')
      return data
    },
  })
}

// Package Hooks
export function usePackages() {
  return useQuery({
    queryKey: ['packages'],
    queryFn: async () => {
      const { data } = await api.get('/packages/installed')
      return data
    },
  })
}

export function useUpdates() {
  return useQuery({
    queryKey: ['packages', 'updates'],
    queryFn: async () => {
      const { data } = await api.get('/packages/updates')
      return data
    },
    refetchInterval: 300000, // Check every 5 minutes
  })
}

// Logs Hooks
export function useLogs(service?: string, level?: string, limit: number = 100) {
  return useQuery({
    queryKey: ['logs', service, level, limit],
    queryFn: async () => {
      const params = new URLSearchParams()
      if (service) params.append('service', service)
      if (level) params.append('level', level)
      params.append('limit', limit.toString())
      
      const { data } = await api.get(`/logs/?${params.toString()}`)
      return data
    },
  })
}
