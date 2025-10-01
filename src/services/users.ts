'use client'
import { apiEndpoints } from '@/configs/apis'
import { api } from '@/lib/axios'
import { SetupProfileDto } from '@/lib/types'

export const getMe = async () => {
	const response = await api.get(apiEndpoints.user.me)
	return response.data
}

export const setupProfile = async (setupProfileDto: SetupProfileDto) => {
	const response = await api.post(apiEndpoints.user.me, setupProfileDto)
	return response.data
}
