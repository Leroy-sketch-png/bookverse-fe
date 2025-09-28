'use client'
import { apiEndpoints } from '@/configs/apis'
import { api } from '@/lib/axios'

export const getMe = async () => {
	const response = await api.get(apiEndpoints.user.me)
	return response.data
}
