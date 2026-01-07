/**
 * Moderation Hooks - TanStack Query hooks for moderation
 */

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import {
    getModerationSummary,
    getFlaggedListings,
    reviewFlaggedListing,
    getReports,
    takeActionOnReport,
    getDisputes,
    resolveDispute,
} from '@/services/moderation'
import type {
    ModerationActionRequest,
    FlaggedListingsFilter,
    ReportsFilter,
    DisputesFilter,
} from '@/lib/@types/moderation.type'
import { handleAxiosError } from '@/lib/utils'
import { toast } from 'react-toastify'

// Query keys for cache management
export const moderationKeys = {
    all: ['moderation'] as const,
    summary: () => [...moderationKeys.all, 'summary'] as const,
    listings: (filters?: FlaggedListingsFilter) =>
        [...moderationKeys.all, 'listings', filters] as const,
    reports: (filters?: ReportsFilter) =>
        [...moderationKeys.all, 'reports', filters] as const,
    disputes: (filters?: DisputesFilter) =>
        [...moderationKeys.all, 'disputes', filters] as const,
}

// ============ Summary ============

export function useModerationSummary() {
    return useQuery({
        queryKey: moderationKeys.summary(),
        queryFn: getModerationSummary,
        staleTime: 30 * 1000, // 30 seconds
    })
}

// ============ Flagged Listings ============

export function useFlaggedListings(filters: FlaggedListingsFilter = {}) {
    return useQuery({
        queryKey: moderationKeys.listings(filters),
        queryFn: () => getFlaggedListings(filters),
        staleTime: 30 * 1000,
    })
}

export function useReviewFlaggedListing() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({
            flagId,
            request,
        }: {
            flagId: number
            request: ModerationActionRequest
        }) => reviewFlaggedListing(flagId, request),
        onSuccess: () => {
            toast.success('Listing reviewed successfully')
            // Invalidate all listing queries and summary
            queryClient.invalidateQueries({ queryKey: moderationKeys.all })
        },
        onError: (error: unknown) => handleAxiosError(error),
    })
}

// ============ User Reports ============

export function useReports(filters: ReportsFilter = {}) {
    return useQuery({
        queryKey: moderationKeys.reports(filters),
        queryFn: () => getReports(filters),
        staleTime: 30 * 1000,
    })
}

export function useTakeActionOnReport() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({
            reportId,
            request,
        }: {
            reportId: number
            request: ModerationActionRequest
        }) => takeActionOnReport(reportId, request),
        onSuccess: () => {
            toast.success('Report action completed')
            queryClient.invalidateQueries({ queryKey: moderationKeys.all })
        },
        onError: (error: unknown) => handleAxiosError(error),
    })
}

// ============ Disputes ============

export function useDisputes(filters: DisputesFilter = {}) {
    return useQuery({
        queryKey: moderationKeys.disputes(filters),
        queryFn: () => getDisputes(filters),
        staleTime: 30 * 1000,
    })
}

export function useResolveDispute() {
    const queryClient = useQueryClient()

    return useMutation({
        mutationFn: ({
            disputeId,
            request,
        }: {
            disputeId: number
            request: ModerationActionRequest
        }) => resolveDispute(disputeId, request),
        onSuccess: () => {
            toast.success('Dispute resolved successfully')
            queryClient.invalidateQueries({ queryKey: moderationKeys.all })
        },
        onError: (error: unknown) => handleAxiosError(error),
    })
}
