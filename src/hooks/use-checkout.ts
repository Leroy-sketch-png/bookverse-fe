import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/configs/query-keys'
import {
	createCheckoutSession,
	getCheckoutSession,
	applyCheckoutVoucher,
	removeCheckoutVoucher,
	updateCheckoutSession,
	completeCheckout,
	verifyPayment,
	getShippingAddresses,
	createShippingAddress,
	updateShippingAddress,
	deleteShippingAddress,
	setDefaultShippingAddress,
} from '@/services/checkout'
import type {
	UpdateCheckoutRequest,
	CompleteCheckoutRequest,
	CreateShippingAddressRequest,
	UpdateShippingAddressRequest,
} from '@/lib/@types/checkout.type'
import type { VerifyPaymentRequest } from '@/services/checkout'
import { toast } from 'react-toastify'
import { handleAxiosError } from '@/lib/utils'
import { useAuthStore } from '@/store/authStore'

// ─────────────────────────────────────────────────────────────────────────────
// Checkout Session Hooks
// ─────────────────────────────────────────────────────────────────────────────

export function useCreateCheckoutSession() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: createCheckoutSession,
		onSuccess: (session) => {
			// Cache the session (convert to string for consistent key)
			queryClient.setQueryData(queryKeys.checkout.session(String(session.sessionId)), session)
		},
		onError: (error) => handleAxiosError(error),
	})
}

export function useCheckoutSession(sessionId: string | null) {
	return useQuery({
		queryKey: queryKeys.checkout.session(sessionId || ''),
		queryFn: () => getCheckoutSession(sessionId!),
		enabled: !!sessionId,
		staleTime: 5 * 60 * 1000, // 5 min - session expires in 30 min
	})
}

export function useApplyCheckoutVoucher(sessionId: string) {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (code: string) => applyCheckoutVoucher(sessionId, code),
		onSuccess: () => {
			toast.success('Voucher applied!')
			queryClient.invalidateQueries({ queryKey: queryKeys.checkout.session(sessionId) })
		},
		onError: (error) => handleAxiosError(error),
	})
}

export function useRemoveCheckoutVoucher(sessionId: string) {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: () => removeCheckoutVoucher(sessionId),
		onSuccess: () => {
			toast.success('Voucher removed')
			queryClient.invalidateQueries({ queryKey: queryKeys.checkout.session(sessionId) })
		},
		onError: (error) => handleAxiosError(error),
	})
}

export function useUpdateCheckout(sessionId: string) {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (updates: UpdateCheckoutRequest) => updateCheckoutSession(sessionId, updates),
		onSuccess: (session) => {
			queryClient.setQueryData(queryKeys.checkout.session(sessionId), session)
			// If a new address was created inline, invalidate addresses cache
			// so the UI shows the newly added address in the list
			if (session.selectedAddressId) {
				queryClient.invalidateQueries({ queryKey: queryKeys.shippingAddresses })
			}
		},
		onError: (error) => handleAxiosError(error),
	})
}

export function useCompleteCheckout(sessionId: string) {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (request?: CompleteCheckoutRequest) => completeCheckout(sessionId, request),
		onSuccess: () => {
			// Clear checkout session cache
			queryClient.removeQueries({ queryKey: queryKeys.checkout.session(sessionId) })
			// Cart will be cleared on backend - invalidate to refresh
			queryClient.invalidateQueries({ queryKey: queryKeys.cart })
		},
		onError: (error) => handleAxiosError(error),
	})
}

// ─────────────────────────────────────────────────────────────────────────────
// Payment Hooks
// ─────────────────────────────────────────────────────────────────────────────

export function useConfirmPayment() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (request: VerifyPaymentRequest) => verifyPayment(request),
		onSuccess: (result) => {
			toast.success('Payment confirmed!')
			// Refetch order to get updated status (defensive check for null result)
			if (result?.orderId) {
				queryClient.invalidateQueries({ queryKey: queryKeys.orders.detail(result.orderId) })
			}
		},
		onError: (error) => handleAxiosError(error),
	})
}

// ─────────────────────────────────────────────────────────────────────────────
// Shipping Address Hooks
// ─────────────────────────────────────────────────────────────────────────────

export function useShippingAddresses() {
	const isLoggedIn = useAuthStore(state => state.isLoggedIn)
	
	return useQuery({
		queryKey: queryKeys.shippingAddresses,
		queryFn: getShippingAddresses,
		enabled: isLoggedIn, // Require auth to prevent 401
	})
}

export function useCreateShippingAddress() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (address: CreateShippingAddressRequest) => createShippingAddress(address),
		onSuccess: () => {
			toast.success('Address added!')
			queryClient.invalidateQueries({ queryKey: queryKeys.shippingAddresses })
		},
		onError: (error) => handleAxiosError(error),
	})
}

export function useUpdateShippingAddress() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ id, updates }: { id: number; updates: UpdateShippingAddressRequest }) =>
			updateShippingAddress(id, updates),
		onSuccess: () => {
			toast.success('Address updated!')
			queryClient.invalidateQueries({ queryKey: queryKeys.shippingAddresses })
		},
		onError: (error) => handleAxiosError(error),
	})
}

export function useDeleteShippingAddress() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (id: number) => deleteShippingAddress(id),
		onSuccess: () => {
			toast.success('Address deleted')
			queryClient.invalidateQueries({ queryKey: queryKeys.shippingAddresses })
		},
		onError: (error) => handleAxiosError(error),
	})
}

export function useSetDefaultAddress() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: (id: number) => setDefaultShippingAddress(id),
		onSuccess: () => {
			toast.success('Default address updated')
			queryClient.invalidateQueries({ queryKey: queryKeys.shippingAddresses })
		},
		onError: (error) => handleAxiosError(error),
	})
}
