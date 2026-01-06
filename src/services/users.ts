'use client'
import { apiEndpoints } from '@/configs/apis'
import { AuthChangePasswordRequest, AuthChangePasswordResponse, SetupProfileDto } from '@/lib/@types'
import { api } from '@/lib/axios'

export const getMe = async () => {
	const response = await api.get(apiEndpoints.user.me)
	return response.data
}

export const setupProfile = async (setupProfileDto: SetupProfileDto) => {
	const response = await api.post(apiEndpoints.user.me, setupProfileDto)
	return response.data
}

/**
 * Change password for authenticated user
 * Vision: POST /api/v1/auth/change-password
 */
export const changePasswordAuth = async (
	request: AuthChangePasswordRequest
): Promise<AuthChangePasswordResponse> => {
	const response = await api.patch(apiEndpoints.user.changePassword, request)
	return response.data
}
