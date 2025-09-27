'use client'
import { apiEndpoints } from '@/configs/apis'
import { api } from '@/lib/axios'

export const getMyInfo = async () => {
	const response = await api.get(apiEndpoints.user.myInfo)
	return response.data
}
