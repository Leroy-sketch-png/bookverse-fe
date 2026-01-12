/**
 * Admin services for platform management.
 * Backend: AdminController, AdminService
 */

import { apiEndpoints } from '@/configs/apis'
import {
	PlatformStatsResponse,
	ProApplicationsListResponse,
	ProApplicationsParams,
	ReviewApplicationRequest,
	ReviewApplicationResponse,
} from '@/lib/@types'
import { api } from '@/lib/axios'

/**
 * Get platform statistics for admin dashboard.
 * @param period Number of days for trend calculation (default: 30)
 */
export const getPlatformStats = async (
	period: number = 30,
): Promise<PlatformStatsResponse> => {
	const response = await api.get<PlatformStatsResponse>(
		apiEndpoints.admin.stats,
		{ params: { period } },
	)
	return response.data
}

/**
 * Get paginated list of PRO seller applications.
 */
export const getProApplications = async (
	params: ProApplicationsParams = {},
): Promise<ProApplicationsListResponse> => {
	const queryParams = new URLSearchParams()

	if (params.page) queryParams.append('page', params.page.toString())
	if (params.limit) queryParams.append('limit', params.limit.toString())
	if (params.status && params.status !== 'all') {
		queryParams.append('status', params.status)
	}

	const queryString = queryParams.toString()
	const url = queryString
		? `${apiEndpoints.admin.proApplications.list}?${queryString}`
		: apiEndpoints.admin.proApplications.list

	const response = await api.get<ProApplicationsListResponse>(url)
	return response.data
}

/**
 * Approve a PRO seller application.
 */
export const approveProApplication = async (
	applicationId: number,
	request?: ReviewApplicationRequest,
): Promise<ReviewApplicationResponse> => {
	const response = await api.post<ReviewApplicationResponse>(
		apiEndpoints.admin.proApplications.approve(applicationId),
		request || {},
	)
	return response.data
}

/**
 * Reject a PRO seller application.
 */
export const rejectProApplication = async (
	applicationId: number,
	request: ReviewApplicationRequest,
): Promise<ReviewApplicationResponse> => {
	const response = await api.post<ReviewApplicationResponse>(
		apiEndpoints.admin.proApplications.reject(applicationId),
		request,
	)
	return response.data
}

// ─────────────────────────────────────────────────────────────────────────────
// Admin Payout Management (Jan 2026)
// ─────────────────────────────────────────────────────────────────────────────

import { PayoutResponse, PayoutsListResponse } from '@/lib/@types/seller.type'

/**
 * Get pending payouts count for badge display.
 */
export const getPendingPayoutCount = async (): Promise<{ count: number }> => {
	const response = await api.get<{ code: number; result: { count: number } }>(
		apiEndpoints.admin.payouts.pendingCount,
	)
	return response.data.result
}

/**
 * Get pending payouts for admin approval.
 */
export const getPendingPayouts = async (
	page: number = 1,
	limit: number = 10,
): Promise<PayoutsListResponse> => {
	const response = await api.get<PayoutsListResponse>(
		apiEndpoints.admin.payouts.pending,
		{ params: { page, limit } },
	)
	return response.data
}

/**
 * Approve a payout request.
 */
export const approvePayout = async (payoutId: number): Promise<PayoutResponse> => {
	const response = await api.post<PayoutResponse>(
		apiEndpoints.admin.payouts.approve(payoutId),
	)
	return response.data
}

/**
 * Reject a payout request with mandatory reason for seller transparency.
 */
export const rejectPayout = async (payoutId: number, reason: string): Promise<PayoutResponse> => {
	const response = await api.post<PayoutResponse>(
		apiEndpoints.admin.payouts.reject(payoutId),
		{ reason },
	)
	return response.data
}

/**
 * Get payout history for a specific seller (admin only).
 * Used to view a seller's complete payout history from the admin payouts tab.
 */
export const getSellerPayoutHistory = async (
	sellerId: number,
	page = 1,
	limit = 10,
): Promise<PayoutsListResponse> => {
	const response = await api.get<PayoutsListResponse>(
		apiEndpoints.admin.payouts.sellerHistory(sellerId),
		{ params: { page, limit } },
	)
	return response.data
}

// ─────────────────────────────────────────────────────────────────────────────
// Admin User Management (Jan 2026)
// ─────────────────────────────────────────────────────────────────────────────

import type { UsersListResponse, AdminUserResponse, RoleName } from '@/lib/@types/admin.type'

export interface GetUsersParams {
	page?: number
	limit?: number
	search?: string
	role?: RoleName
}

/**
 * Get paginated list of users for admin management.
 */
export const getUsers = async (params: GetUsersParams = {}): Promise<UsersListResponse> => {
	const response = await api.get<UsersListResponse>(
		apiEndpoints.admin.users.list,
		{ params },
	)
	return response.data
}

/**
 * Assign a role to a user.
 */
export const assignRole = async (
	userId: number,
	role: RoleName,
): Promise<AdminUserResponse> => {
	const response = await api.post<AdminUserResponse>(
		apiEndpoints.admin.users.assignRole(userId),
		{ role },
	)
	return response.data
}

/**
 * Remove a role from a user.
 */
export const removeRole = async (
	userId: number,
	role: RoleName,
): Promise<AdminUserResponse> => {
	const response = await api.delete<AdminUserResponse>(
		apiEndpoints.admin.users.removeRole(userId, role),
	)
	return response.data
}

/**
 * Suspend a user account.
 */
export const suspendUser = async (
	userId: number,
	reason?: string,
): Promise<AdminUserResponse> => {
	const response = await api.post<AdminUserResponse>(
		apiEndpoints.admin.users.suspend(userId),
		{ reason },
	)
	return response.data
}

/**
 * Reactivate a suspended user account.
 */
export const reactivateUser = async (userId: number): Promise<AdminUserResponse> => {
	const response = await api.post<AdminUserResponse>(
		apiEndpoints.admin.users.reactivate(userId),
	)
	return response.data
}
