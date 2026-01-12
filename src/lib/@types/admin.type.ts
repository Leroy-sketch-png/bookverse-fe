/**
 * Admin types aligned with Vision 2.0 (vision/API_CONTRACTS.md)
 * Backend: AdminController, PlatformStatsResponse, ProApplicationDetailResponse
 */

import { ApplicationStatus } from '@/lib/enums'

// ─────────────────────────────────────────────────────────────────────────────
// Platform Stats (GET /admin/stats)
// ─────────────────────────────────────────────────────────────────────────────

export interface PlatformUserStats {
	total: number
	trend: number // percentage change
	buyers: number
	sellers: number
	proSellers: number
}

export interface PlatformRevenueStats {
	total: number
	trend: number // percentage change
	platformFee: number
	transactionCount: number
}

export interface PlatformListingStats {
	active: number
	trend: number // percentage change
	available: number
	sold: number
}

export interface PlatformIssueStats {
	pending: number
	trend: number // percentage change
	moderation: number
	disputes: number
	verifications: number
}

export interface PlatformStats {
	users: PlatformUserStats
	revenue: PlatformRevenueStats
	listings: PlatformListingStats
	issues: PlatformIssueStats
}

export interface PlatformStatsResponse {
	code: number
	message?: string
	result: PlatformStats
}

// ─────────────────────────────────────────────────────────────────────────────
// PRO Applications (GET /admin/pro-applications)
// ─────────────────────────────────────────────────────────────────────────────

export interface ProApplicationDetail {
	id: number
	userId: number
	username: string
	email: string
	businessName: string
	businessAddress: string
	businessPhone: string
	taxId: string
	businessLicenseNumber?: string
	businessDescription: string
	yearsInBusiness?: number
	monthlyInventory?: number
	documentUrls: string[]
	status: ApplicationStatus
	reviewNotes?: string
	submittedAt: string
	reviewedAt?: string
	reviewedBy?: number
}

export interface ProApplicationsListResponse {
	code: number
	message?: string
	result: {
		data: ProApplicationDetail[]
		meta: {
			page: number
			totalPages: number
			totalItems: number
			limit: number
			hasNext: boolean
			hasPrev: boolean
		}
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// PRO Application Actions
// ─────────────────────────────────────────────────────────────────────────────

export interface ReviewApplicationRequest {
	notes?: string
}

export interface ReviewApplicationResponse {
	code: number
	message?: string
	result: {
		id: number
		status: ApplicationStatus
		businessName: string
		reviewNotes?: string
		reviewedAt: string
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// Query Params
// ─────────────────────────────────────────────────────────────────────────────

export interface ProApplicationsParams {
	status?: ApplicationStatus | 'all'
	page?: number
	limit?: number
}

// ─────────────────────────────────────────────────────────────────────────────
// User Management (GET /admin/users, POST /admin/users/:id/suspend, etc.)
// ─────────────────────────────────────────────────────────────────────────────

export type RoleName = 'ROLE_USER' | 'ROLE_SELLER' | 'ROLE_PRO_SELLER' | 'ROLE_MODERATOR' | 'ROLE_ADMIN'

export interface AdminUser {
	id: number
	username: string
	email: string
	enabled: boolean
	isVerified: boolean
	roles: RoleName[]  // Backend returns role name strings directly
	profile?: {
		displayName?: string
		avatarUrl?: string
		accountType?: string
		isProSeller?: boolean
	}
	createdAt: string
}

export interface AdminUserResponse {
	code: number
	message?: string
	result: AdminUser
}

export interface UsersListResponse {
	code: number
	message?: string
	result: {
		data: AdminUser[]
		meta: {
			page: number
			totalPages: number
			totalItems: number
			limit: number
			hasNext: boolean
			hasPrev: boolean
		}
	}
}
