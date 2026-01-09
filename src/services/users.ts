'use client'
import { apiEndpoints } from '@/configs/apis'
import { 
	AuthChangePasswordRequest, 
	AuthChangePasswordResponse, 
	SetupProfileDto,
	ProfileUpdateRequest,
	ProfileUpdateResponse 
} from '@/lib/@types'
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
 * Update profile for authenticated user
 * PUT /api/me
 */
export const updateProfile = async (
	request: ProfileUpdateRequest
): Promise<ProfileUpdateResponse> => {
	const response = await api.put(apiEndpoints.user.updateProfile, request)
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

/**
 * Update avatar for authenticated user
 * PATCH /api/me/avatar with multipart/form-data
 */
export const updateAvatar = async (file: File): Promise<{ avatarUrl: string }> => {
	const formData = new FormData()
	formData.append('file', file)
	
	const response = await api.patch(apiEndpoints.user.updateAvatar, formData, {
		headers: { 'Content-Type': 'multipart/form-data' },
	})
	return response.data.result
}
