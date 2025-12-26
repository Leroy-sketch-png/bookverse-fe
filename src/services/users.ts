'use client'
import { apiEndpoints } from '@/configs/apis'
import { SetupProfileDto } from '@/lib/@types'
import { api } from '@/lib/axios'

export const getMe = async () => {
	const response = await api.get(apiEndpoints.user.me)
	return response.data
}

export const setupProfile = async (setupProfileDto: SetupProfileDto) => {
	const response = await api.post(apiEndpoints.user.me, setupProfileDto)
	return response.data
}
