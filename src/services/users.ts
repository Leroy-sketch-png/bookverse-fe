'use client'
import { apiEndpoints } from '@/configs/apis'
import { 
	AuthChangePasswordRequest, 
	AuthChangePasswordResponse, 
	SetupProfileDto,
	ProfileUpdateRequest,
	ProfileUpdateResponse,
	GetMeResponse,
	User
} from '@/lib/@types'
import { api } from '@/lib/axios'

/**
 * Transform backend ProfileResponse (flat) to frontend User type (nested profile)
 * 
 * Backend returns: { id, userId, displayName, avatarUrl, preferences, roles, ... }
 * Frontend expects: { id, email, username, profile: { displayName, avatar, preferences }, roles, ... }
 * 
 * NOTE: Using `any` because backend ProfileResponse type is not yet defined.
 * TODO: Define ProfileResponse in @/lib/@types and type this properly.
 */
function transformProfileResponseToUser(backendResponse: Record<string, unknown>): User {
	return {
		id: backendResponse.userId || backendResponse.id,
		email: backendResponse.email || '', // Backend ProfileResponse doesn't include email
		username: backendResponse.displayName || '', // Use displayName as fallback
		profile: {
			displayName: backendResponse.displayName || '',
			avatar: backendResponse.avatarUrl || null,
			bio: backendResponse.bio || null,
			phone: backendResponse.phoneNumber || undefined,
			location: backendResponse.location || undefined,
			joinedAt: backendResponse.createdAt || undefined,
			preferences: backendResponse.preferences || null,
		},
		roles: backendResponse.roles || [],
		accountType: backendResponse.accountType || 'BUYER',
		isVerified: true, // Assume verified if profile exists
		stats: backendResponse.ratingAvg ? {
			totalOrders: 0,
			totalSales: 0,
			rating: backendResponse.ratingAvg || 0,
			reviewCount: backendResponse.ratingCount || 0,
		} : undefined,
	}
}

export const getMe = async (): Promise<GetMeResponse> => {
	const response = await api.get(apiEndpoints.user.me)
	// Transform backend flat ProfileResponse to frontend nested User type
	const user = transformProfileResponseToUser(response.data.result)
	return {
		code: response.data.code,
		message: response.data.message,
		result: user,
	}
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
