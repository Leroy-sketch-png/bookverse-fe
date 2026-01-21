import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '@/configs/query-keys'
import { getMyOrders, getOrderById, cancelOrder } from '@/services/orders'
import type { BuyerOrdersParams } from '@/lib/@types/order.type'
import { toast } from 'react-toastify'
import { handleAxiosError } from '@/lib/utils'
import { useAuthStore } from '@/store/authStore'

// ─────────────────────────────────────────────────────────────────────────────
// Buyer Orders Hooks (per vision/features/buyer-flow.md §5)
// ─────────────────────────────────────────────────────────────────────────────

export function useMyOrders(params: BuyerOrdersParams = {}) {
	const isLoggedIn = useAuthStore(state => state.isLoggedIn)
	
	return useQuery({
		queryKey: queryKeys.orders.myOrders(params),
		queryFn: () => getMyOrders(params),
		enabled: isLoggedIn, // Only fetch orders when authenticated
	})
}

export function useOrderDetail(orderId: string | null) {
	const isLoggedIn = useAuthStore(state => state.isLoggedIn)
	
	return useQuery({
		queryKey: queryKeys.orders.detail(orderId || ''),
		queryFn: () => getOrderById(orderId!),
		enabled: !!orderId && isLoggedIn, // Require auth to prevent 401
	})
}

export function useCancelOrder() {
	const queryClient = useQueryClient()

	return useMutation({
		mutationFn: ({ orderId, reason }: { orderId: string; reason: string }) =>
			cancelOrder(orderId, reason),
		onSuccess: (_, { orderId }) => {
			toast.success('Order cancelled successfully')
			// Invalidate orders list and specific order
			queryClient.invalidateQueries({ queryKey: queryKeys.orders.all })
			queryClient.invalidateQueries({ queryKey: queryKeys.orders.detail(orderId) })
		},
		onError: (error) => handleAxiosError(error),
	})
}
