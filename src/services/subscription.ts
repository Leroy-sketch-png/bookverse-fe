import { apiEndpoints } from '@/configs/apis'
import { api } from '@/lib/axios'
import type { ApiResponse } from '@/lib/@types/common.type'

// ============================================================================
// Types
// ============================================================================

export type SubscriptionStatus = {
    isPro: boolean
    subscriptionId?: string
    status: 'active' | 'cancelled' | 'past_due' | 'none'
    currentPeriodEnd?: string
    cancelAtPeriodEnd?: boolean
    priceId?: string
}

export type UpgradeResponse = {
    checkoutUrl: string
}

export type BillingPortalResponse = {
    portalUrl: string
}

export type ConnectStatus = {
    hasAccount: boolean
    accountId?: string
    chargesEnabled: boolean
    payoutsEnabled: boolean
    detailsSubmitted: boolean
    onboardingComplete: boolean
}

export type OnboardResponse = {
    onboardingUrl: string
}

export type DashboardResponse = {
    dashboardUrl: string
}

// ============================================================================
// Subscription Services
// ============================================================================

/**
 * Get current subscription status
 */
export async function getSubscriptionStatus(): Promise<SubscriptionStatus> {
    const { data } = await api.get<ApiResponse<SubscriptionStatus>>(
        apiEndpoints.subscription.status
    )
    return data.result
}

/**
 * Create checkout session to upgrade to PRO
 * Returns the Stripe Checkout URL to redirect user to
 */
export async function upgradeToProSeller(): Promise<UpgradeResponse> {
    const { data } = await api.post<ApiResponse<UpgradeResponse>>(
        apiEndpoints.subscription.upgrade
    )
    return data.result
}

/**
 * Cancel PRO subscription (will downgrade at period end)
 */
export async function cancelSubscription(): Promise<{ success: boolean; message: string }> {
    const { data } = await api.post<ApiResponse<{ success: boolean; message: string }>>(
        apiEndpoints.subscription.cancel
    )
    return data.result
}

/**
 * Resume cancelled subscription (if still in grace period)
 */
export async function resumeSubscription(): Promise<{ success: boolean; message: string }> {
    const { data } = await api.post<ApiResponse<{ success: boolean; message: string }>>(
        apiEndpoints.subscription.resume
    )
    return data.result
}

/**
 * Get billing portal URL for subscription management
 */
export async function getBillingPortal(): Promise<BillingPortalResponse> {
    const { data } = await api.get<ApiResponse<BillingPortalResponse>>(
        apiEndpoints.subscription.billingPortal
    )
    return data.result
}

// ============================================================================
// Stripe Connect Services
// ============================================================================

/**
 * Get Connect account status
 */
export async function getConnectStatus(): Promise<ConnectStatus> {
    const { data } = await api.get<ApiResponse<ConnectStatus>>(
        apiEndpoints.connect.status
    )
    return data.result
}

/**
 * Start Connect onboarding (creates account if needed)
 */
export async function startConnectOnboarding(): Promise<OnboardResponse> {
    const { data } = await api.post<ApiResponse<OnboardResponse>>(
        apiEndpoints.connect.onboard
    )
    return data.result
}

/**
 * Refresh onboarding URL (if previous one expired)
 */
export async function refreshConnectOnboarding(): Promise<OnboardResponse> {
    const { data } = await api.post<ApiResponse<OnboardResponse>>(
        apiEndpoints.connect.refreshOnboard
    )
    return data.result
}

/**
 * Get Stripe Express Dashboard URL
 */
export async function getConnectDashboard(): Promise<DashboardResponse> {
    const { data } = await api.get<ApiResponse<DashboardResponse>>(
        apiEndpoints.connect.dashboard
    )
    return data.result
}
