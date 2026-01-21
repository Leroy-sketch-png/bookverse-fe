import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { handleAxiosError } from '@/lib/utils'
import {
    getSubscriptionStatus,
    upgradeToProSeller,
    cancelSubscription,
    resumeSubscription,
    getBillingPortal,
    getConnectStatus,
    startConnectOnboarding,
    refreshConnectOnboarding,
    getConnectDashboard,
} from '@/services/subscription'
import { toast } from 'react-toastify'

// ============================================================================
// Query Keys
// ============================================================================

const subscriptionKeys = {
    status: ['subscription', 'status'] as const,
    connectStatus: ['connect', 'status'] as const,
}

// ============================================================================
// Subscription Hooks
// ============================================================================

/**
 * Get current subscription status
 */
export function useSubscriptionStatus() {
    return useQuery({
        queryKey: subscriptionKeys.status,
        queryFn: getSubscriptionStatus,
        staleTime: 60 * 1000, // 1 minute
    })
}

/**
 * Upgrade to PRO seller (redirects to Stripe Checkout)
 */
export function useUpgradeToProSeller() {
    return useMutation({
        mutationFn: upgradeToProSeller,
        onSuccess: (data) => {
            // Redirect to Stripe Checkout
            if (data.checkoutUrl) {
                window.location.href = data.checkoutUrl
            }
        },
        onError: handleAxiosError,
    })
}

/**
 * Cancel subscription
 */
export function useCancelSubscription() {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: cancelSubscription,
        onSuccess: (data) => {
            if (data.success) {
                toast.success(data.message)
                queryClient.invalidateQueries({ queryKey: subscriptionKeys.status })
            } else {
                toast.error(data.message)
            }
        },
        onError: handleAxiosError,
    })
}

/**
 * Resume cancelled subscription
 */
export function useResumeSubscription() {
    const queryClient = useQueryClient()
    
    return useMutation({
        mutationFn: resumeSubscription,
        onSuccess: (data) => {
            if (data.success) {
                toast.success(data.message)
                queryClient.invalidateQueries({ queryKey: subscriptionKeys.status })
            } else {
                toast.error(data.message)
            }
        },
        onError: handleAxiosError,
    })
}

/**
 * Get billing portal URL
 */
export function useBillingPortal() {
    return useMutation({
        mutationFn: getBillingPortal,
        onSuccess: (data) => {
            if (data.portalUrl) {
                window.open(data.portalUrl, '_blank')
            }
        },
        onError: handleAxiosError,
    })
}

// ============================================================================
// Stripe Connect Hooks
// ============================================================================

/**
 * Get Connect account status
 */
export function useConnectStatus() {
    return useQuery({
        queryKey: subscriptionKeys.connectStatus,
        queryFn: getConnectStatus,
        staleTime: 60 * 1000,
    })
}

/**
 * Start Connect onboarding
 */
export function useStartConnectOnboarding() {
    return useMutation({
        mutationFn: startConnectOnboarding,
        onSuccess: (data) => {
            if (data.onboardingUrl) {
                window.location.href = data.onboardingUrl
            } else {
                // Backend returned null URL - Stripe Connect may be disabled or failed
                toast.error('Unable to connect bank account. Please try again later or contact support.')
            }
        },
        onError: handleAxiosError,
    })
}

/**
 * Refresh Connect onboarding
 */
export function useRefreshConnectOnboarding() {
    return useMutation({
        mutationFn: refreshConnectOnboarding,
        onSuccess: (data) => {
            if (data.onboardingUrl) {
                window.location.href = data.onboardingUrl
            } else {
                toast.error('Unable to resume bank setup. Please try again later.')
            }
        },
        onError: handleAxiosError,
    })
}

/**
 * Get Connect dashboard URL
 */
export function useConnectDashboard() {
    return useMutation({
        mutationFn: getConnectDashboard,
        onSuccess: (data) => {
            if (data.dashboardUrl) {
                window.open(data.dashboardUrl, '_blank')
            }
        },
        onError: handleAxiosError,
    })
}
