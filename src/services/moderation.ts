/**
 * Moderation Service - API calls for moderation endpoints
 * Source: BE ModerationController @ /api/moderation/*
 */

import { apiEndpoints } from '@/configs/apis'
import { api } from '@/lib/axios'
import type {
    ModerationSummaryResponse,
    FlaggedListingsPagedResponse,
    FlaggedListingResponse,
    UserReportsPagedResponse,
    UserReportResponse,
    DisputesPagedResponse,
    DisputeResponse,
    ModerationActionRequest,
    FlaggedListingsFilter,
    ReportsFilter,
    DisputesFilter,
} from '@/lib/@types/moderation.type'

// ============ Summary ============

export const getModerationSummary = async (): Promise<ModerationSummaryResponse> => {
    const { data } = await api.get<ModerationSummaryResponse>(
        apiEndpoints.moderation.summary
    )
    return data
}

// ============ Flagged Listings ============

export const getFlaggedListings = async (
    filters: FlaggedListingsFilter = {}
): Promise<FlaggedListingsPagedResponse> => {
    const params = new URLSearchParams()
    if (filters.status) params.append('status', filters.status)
    if (filters.severity) params.append('severity', filters.severity)
    if (filters.flagType) params.append('flagType', filters.flagType)
    if (filters.page) params.append('page', filters.page.toString())
    if (filters.limit) params.append('limit', filters.limit.toString())

    const { data } = await api.get<FlaggedListingsPagedResponse>(
        `${apiEndpoints.moderation.listings.list}?${params.toString()}`
    )
    return data
}

export const reviewFlaggedListing = async (
    flagId: number,
    request: ModerationActionRequest
): Promise<FlaggedListingResponse> => {
    const { data } = await api.post<FlaggedListingResponse>(
        apiEndpoints.moderation.listings.review(flagId),
        request
    )
    return data
}

// ============ User Reports ============

export const getReports = async (
    filters: ReportsFilter = {}
): Promise<UserReportsPagedResponse> => {
    const params = new URLSearchParams()
    if (filters.status) params.append('status', filters.status)
    if (filters.type) params.append('type', filters.type)
    if (filters.priority) params.append('priority', filters.priority)
    if (filters.page) params.append('page', filters.page.toString())
    if (filters.limit) params.append('limit', filters.limit.toString())

    const { data } = await api.get<UserReportsPagedResponse>(
        `${apiEndpoints.moderation.reports.list}?${params.toString()}`
    )
    return data
}

export const takeActionOnReport = async (
    reportId: number,
    request: ModerationActionRequest
): Promise<UserReportResponse> => {
    const { data } = await api.post<UserReportResponse>(
        apiEndpoints.moderation.reports.action(reportId),
        request
    )
    return data
}

/**
 * Get reports submitted by the current user.
 */
export const getMyReports = async (
    page: number = 1,
    limit: number = 10
): Promise<UserReportsPagedResponse> => {
    const { data } = await api.get<UserReportsPagedResponse>(
        apiEndpoints.moderation.reports.my,
        { params: { page, limit } }
    )
    return data
}

// ============ Disputes ============

export const getDisputes = async (
    filters: DisputesFilter = {}
): Promise<DisputesPagedResponse> => {
    const params = new URLSearchParams()
    if (filters.status) params.append('status', filters.status)
    if (filters.page) params.append('page', filters.page.toString())
    if (filters.limit) params.append('limit', filters.limit.toString())

    const { data } = await api.get<DisputesPagedResponse>(
        `${apiEndpoints.moderation.disputes.list}?${params.toString()}`
    )
    return data
}

export const resolveDispute = async (
    disputeId: number,
    request: ModerationActionRequest
): Promise<DisputeResponse> => {
    const { data } = await api.post<DisputeResponse>(
        apiEndpoints.moderation.disputes.resolve(disputeId),
        request
    )
    return data
}

// ============ Buyer-facing Dispute Services ============

import type { DisputeRequest } from '@/lib/@types/moderation.type'

/**
 * File a new dispute for an order.
 * Only the buyer of the order can file a dispute.
 */
export const createDispute = async (
    request: DisputeRequest
): Promise<DisputeResponse> => {
    const { data } = await api.post<DisputeResponse>(
        apiEndpoints.disputes.create,
        request
    )
    return data
}

/**
 * Get disputes filed by the current user.
 */
export const getMyDisputes = async (
    page: number = 1,
    limit: number = 10
): Promise<DisputesPagedResponse> => {
    const { data } = await api.get<DisputesPagedResponse>(
        apiEndpoints.disputes.my,
        { params: { page, limit } }
    )
    return data
}
