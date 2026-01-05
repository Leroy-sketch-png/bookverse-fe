import { apiEndpoints } from '@/configs/apis'
import { api } from '@/lib/axios'
import type {
	BuyerOrder,
	BuyerOrdersParams,
	BuyerOrdersResponse,
	BuyerOrderResponse,
	CancelOrderRequest,
	CancelOrderResponse,
} from '@/lib/@types/order.type'

// ─────────────────────────────────────────────────────────────────────────────
// Buyer Orders (per vision/features/buyer-flow.md §5)
// ─────────────────────────────────────────────────────────────────────────────

export const getMyOrders = async (
	params: BuyerOrdersParams = {}
): Promise<BuyerOrdersResponse['result']> => {
	const { data } = await api.get<BuyerOrdersResponse>(
		apiEndpoints.orders.myOrders,
		{ params }
	)
	return data.result
}

export const getOrderById = async (orderId: string): Promise<BuyerOrder> => {
	const { data } = await api.get<BuyerOrderResponse>(
		apiEndpoints.orders.get(orderId)
	)
	return data.result
}

export const cancelOrder = async (
	orderId: string,
	reason: string
): Promise<CancelOrderResponse['result']> => {
	const { data } = await api.post<CancelOrderResponse>(
		apiEndpoints.orders.cancel(orderId),
		{ reason } as CancelOrderRequest
	)
	return data.result
}
