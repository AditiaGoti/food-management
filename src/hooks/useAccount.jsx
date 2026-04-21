import { useQuery } from '@tanstack/react-query'
import { api } from '../services/api'

export const useAccounts = () => {
  return useQuery({
    queryKey: ['accounts'],
    queryFn: async () => {
      const res = await api.get('/users')
      return res.data.users
    },
  })
}