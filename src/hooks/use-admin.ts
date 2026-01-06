/**
 * Admin hooks for platform management.
 * Uses TanStack Query for data fetching and mutations.
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
	approveProApplication,
	getProApplications,
	getPlatformStats,
	rejectProApplication,
} from '@/services/admin'
import { handleAxiosError } from '@/lib/utils'
import { ProApplicationsParams, ReviewApplicationRequest } from '@/lib/@types'
import { toast } from 'react-toastify'

// ─────────────────────────────────────────────────────────────────────────────
// Platform Stats
// ─────────────────────────────────────────────────────────────────────────────

export function usePlatformStats(period: number = 30) {
	return useQuery({
		queryKey: ['admin', 'stats', period],
		queryFn: () => getPlatformStats(period),
		staleTime: 5 * 60 * 1000, // 5 minutes
	})
}

// ─────────────────────────────────────────────────────────────────────────────
// PRO Applications
// ─────────────────────────────────────────────────────────────────────────────

export function useProApplications(params: ProApplicationsParams = {}) {
	return useQuery({
		queryKey: ['admin', 'pro-applications', params],
		queryFn: () => getProApplications(params),
	})
}

export function useApproveProApplication() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({
			applicationId,
			notes,
		}: {
			applicationId: number
			notes?: string
		}) => approveProApplication(applicationId, notes ? { notes } : undefined),
		onSuccess: () => {
			toast.success('Application approved! User is now a PRO seller.')
			queryClient.invalidateQueries({ queryKey: ['admin', 'pro-applications'] })
			queryClient.invalidateQueries({ queryKey: ['admin', 'stats'] })
		},
		onError: (error: any) => handleAxiosError(error),
	})
}

export function useRejectProApplication() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({
			applicationId,
			request,
		}: {
			applicationId: number
			request: ReviewApplicationRequest
		}) => rejectProApplication(applicationId, request),
		onSuccess: () => {
			toast.success('Application rejected.')
			queryClient.invalidateQueries({ queryKey: ['admin', 'pro-applications'] })
			queryClient.invalidateQueries({ queryKey: ['admin', 'stats'] })
		},
		onError: (error: any) => handleAxiosError(error),
	})
}
