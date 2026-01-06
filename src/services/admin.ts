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
