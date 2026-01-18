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
	getPendingPayouts,
	getPendingPayoutCount,
	approvePayout,
	rejectPayout,
	getSellerPayoutHistory,
	getUsers,
	assignRole,
	removeRole,
	suspendUser,
	reactivateUser,
	GetUsersParams,
} from '@/services/admin'
import { handleAxiosError } from '@/lib/utils'
import { ProApplicationsParams, ReviewApplicationRequest, RoleName } from '@/lib/@types'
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
		onError: (error: unknown) => handleAxiosError(error),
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
		onError: (error: unknown) => handleAxiosError(error),
	})
}

// ─────────────────────────────────────────────────────────────────────────────
// Admin Payout Management (Jan 2026)
// ─────────────────────────────────────────────────────────────────────────────

export function usePendingPayouts(page: number = 1, limit: number = 10) {
	return useQuery({
		queryKey: ['admin', 'payouts', 'pending', page, limit],
		queryFn: () => getPendingPayouts(page, limit),
	})
}

export function usePendingPayoutCount() {
	return useQuery({
		queryKey: ['admin', 'payouts', 'pending-count'],
		queryFn: getPendingPayoutCount,
		staleTime: 60 * 1000, // 1 minute
	})
}

export function useApprovePayout() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (payoutId: number) => approvePayout(payoutId),
		onSuccess: () => {
			toast.success('Payout approved and marked as completed!')
			queryClient.invalidateQueries({ queryKey: ['admin', 'payouts'] })
			queryClient.invalidateQueries({ queryKey: ['admin', 'stats'] })
		},
		onError: (error: unknown) => handleAxiosError(error),
	})
}

export function useRejectPayout() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ payoutId, reason }: { payoutId: number; reason: string }) => 
			rejectPayout(payoutId, reason),
		onSuccess: () => {
			toast.success('Payout request rejected.')
			queryClient.invalidateQueries({ queryKey: ['admin', 'payouts'] })
			queryClient.invalidateQueries({ queryKey: ['admin', 'stats'] })
		},
		onError: (error: unknown) => handleAxiosError(error),
	})
}

/**
 * Get payout history for a specific seller (admin only).
 * Used in PayoutsTab when clicking on a seller to view their full payout history.
 */
export function useSellerPayoutHistory(sellerId: number | null, page = 1, limit = 10) {
	return useQuery({
		queryKey: ['admin', 'seller-payouts', sellerId, page, limit],
		queryFn: () => getSellerPayoutHistory(sellerId!, page, limit),
		enabled: sellerId !== null,
	})
}

// ─────────────────────────────────────────────────────────────────────────────
// Admin User Management (Jan 2026)
// ─────────────────────────────────────────────────────────────────────────────

export function useAdminUsers(params: GetUsersParams = {}) {
	return useQuery({
		queryKey: ['admin', 'users', params],
		queryFn: () => getUsers(params),
	})
}

export function useAssignRole() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ userId, role }: { userId: number; role: RoleName }) =>
			assignRole(userId, role),
		onSuccess: (_, variables) => {
			toast.success(`Role ${variables.role.replace('ROLE_', '')} assigned successfully!`)
			queryClient.invalidateQueries({ queryKey: ['admin', 'users'] })
		},
		onError: (error: unknown) => handleAxiosError(error),
	})
}

export function useRemoveRole() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ userId, role }: { userId: number; role: RoleName }) =>
			removeRole(userId, role),
		onSuccess: (_, variables) => {
			toast.success(`Role ${variables.role.replace('ROLE_', '')} removed successfully!`)
			queryClient.invalidateQueries({ queryKey: ['admin', 'users'] })
		},
		onError: (error: unknown) => handleAxiosError(error),
	})
}

export function useSuspendUser() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ userId, reason }: { userId: number; reason?: string }) =>
			suspendUser(userId, reason),
		onSuccess: () => {
			toast.success('User account suspended.')
			queryClient.invalidateQueries({ queryKey: ['admin', 'users'] })
		},
		onError: (error: unknown) => handleAxiosError(error),
	})
}

export function useReactivateUser() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (userId: number) => reactivateUser(userId),
		onSuccess: () => {
			toast.success('User account reactivated.')
			queryClient.invalidateQueries({ queryKey: ['admin', 'users'] })
		},
		onError: (error: unknown) => handleAxiosError(error),
	})
}
