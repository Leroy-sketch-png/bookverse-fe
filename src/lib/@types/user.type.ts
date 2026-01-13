/**
 * User types aligned with Vision 2.0 (vision/API_CONTRACTS.md)
 */

import { AccountTypeEnum, RoleEnum } from '@/lib/enums'

// ─────────────────────────────────────────────────────────────────────────────
// User Profile (nested in User)
// ─────────────────────────────────────────────────────────────────────────────

export interface UserProfile {
	displayName: string
	avatar: string | null
	bio: string | null
	phone?: string
	location?: string
	joinedAt?: string
	preferences?: string | null // JSON string of UserPreferences
}

// ─────────────────────────────────────────────────────────────────────────────
// User Stats
// ─────────────────────────────────────────────────────────────────────────────

export interface UserStats {
	totalOrders: number
	totalSales: number
	rating: number
	reviewCount: number
}

// ─────────────────────────────────────────────────────────────────────────────
// Core User Type (Vision 2.0)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * User type aligned with Vision 2.0 (vision/VISION_DIFF.md §2.2)
 */
export interface User {
	id: number
	email: string
	username: string
	profile: UserProfile
	roles: RoleEnum[]
	accountType: AccountTypeEnum
	isVerified: boolean
	stats?: UserStats
}

// ─────────────────────────────────────────────────────────────────────────────
// API Responses
// ─────────────────────────────────────────────────────────────────────────────

export interface GetMeResponse {
	code: number
	message?: string
	result: User
}

// ─────────────────────────────────────────────────────────────────────────────
// Profile Update
// ─────────────────────────────────────────────────────────────────────────────

export interface SetupProfileDto {
	fullName: string
	displayName?: string
	phone?: string
	phoneNumber?: string
	bio?: string
	location?: string
	accountType?: AccountTypeEnum
	preferences?: string
}

export type SetupProfileResponse = GetMeResponse

/**
 * Profile update request - all fields optional (PATCH semantics)
 * Backend: ProfileUpdateRequest.java
 */
export interface ProfileUpdateRequest {
	fullName?: string
	displayName?: string
	avatarUrl?: string
	phoneNumber?: string
	location?: string
	bio?: string
	preferences?: string
}

export interface ProfileUpdateResponse {
	code: number
	message?: string
	result: UserProfile
}


