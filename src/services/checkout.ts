import { apiEndpoints } from '@/configs/apis'
import { api } from '@/lib/axios'
import type { ApplyVoucherResponse } from '@/lib/@types/cart.type'
import type {
	CheckoutSession,
	CreateCheckoutSessionResponse,
	UpdateCheckoutRequest,
	UpdateCheckoutResponse,
	CompleteCheckoutRequest,
	CompleteCheckoutResponse,
	OrderConfirmation,
	OrderConfirmationResponse,
	ShippingAddressData,
	ShippingAddressListResponse,
	ShippingAddressResponse,
	CreateShippingAddressRequest,
	UpdateShippingAddressRequest,
} from '@/lib/@types/checkout.type'

// ─────────────────────────────────────────────────────────────────────────────
// Checkout Session
// ─────────────────────────────────────────────────────────────────────────────

export const createCheckoutSession = async (): Promise<CheckoutSession> => {
	const { data } = await api.post<CreateCheckoutSessionResponse>(
		apiEndpoints.checkout.createSession
	)
	return data.result
}

export const getCheckoutSession = async (sessionId: string): Promise<CheckoutSession> => {
	const { data } = await api.get<CreateCheckoutSessionResponse>(
		apiEndpoints.checkout.getSession(sessionId)
	)
	return data.result
}

export const applyCheckoutVoucher = async (
	sessionId: string,
	code: string
): Promise<ApplyVoucherResponse['result']> => {
	const { data } = await api.post<ApplyVoucherResponse>(
		apiEndpoints.checkout.applyVoucher(sessionId),
		{ code }
	)
	return data.result
}

export const removeCheckoutVoucher = async (sessionId: string): Promise<CheckoutSession> => {
	const { data } = await api.delete<CreateCheckoutSessionResponse>(
		apiEndpoints.checkout.removeVoucher(sessionId)
	)
	return data.result
}

export const updateCheckoutSession = async (
	sessionId: string,
	updates: UpdateCheckoutRequest
): Promise<CheckoutSession> => {
	const { data } = await api.patch<UpdateCheckoutResponse>(
		apiEndpoints.checkout.updateSession(sessionId),
		updates
	)
	return data.result
}

export const completeCheckout = async (
	sessionId: string,
	request: CompleteCheckoutRequest = { paymentMethod: 'stripe' }
): Promise<CompleteCheckoutResponse['result']> => {
	const { data } = await api.post<CompleteCheckoutResponse>(
		apiEndpoints.checkout.complete(sessionId),
		request
	)
	return data.result
}

// ─────────────────────────────────────────────────────────────────────────────
// Orders
// ─────────────────────────────────────────────────────────────────────────────

export const getOrder = async (orderId: string): Promise<OrderConfirmation> => {
	const { data } = await api.get<OrderConfirmationResponse>(
		apiEndpoints.orders.get(orderId)
	)
	return data.result
}

// ─────────────────────────────────────────────────────────────────────────────
// Payments
// ─────────────────────────────────────────────────────────────────────────────

export const confirmPayment = async (
	paymentIntentId: string
): Promise<{ success: boolean; orderId: string; orderNumber: string }> => {
	const { data } = await api.post<{
		code: number
		result: { success: boolean; orderId: string; orderNumber: string }
	}>(apiEndpoints.payments.confirm, { paymentIntentId })
	return data.result
}

// ─────────────────────────────────────────────────────────────────────────────
// Shipping Addresses
// ─────────────────────────────────────────────────────────────────────────────

export const getShippingAddresses = async (): Promise<ShippingAddressData[]> => {
	const { data } = await api.get<ShippingAddressListResponse>(
		apiEndpoints.shippingAddresses.list
	)
	return data.result
}

export const getDefaultShippingAddress = async (): Promise<ShippingAddressData> => {
	const { data } = await api.get<ShippingAddressResponse>(
		apiEndpoints.shippingAddresses.default
	)
	return data.result
}

export const getShippingAddress = async (id: number): Promise<ShippingAddressData> => {
	const { data } = await api.get<ShippingAddressResponse>(
		apiEndpoints.shippingAddresses.get(id)
	)
	return data.result
}

export const createShippingAddress = async (
	address: CreateShippingAddressRequest
): Promise<ShippingAddressData> => {
	const { data } = await api.post<ShippingAddressResponse>(
		apiEndpoints.shippingAddresses.create,
		address
	)
	return data.result
}

export const updateShippingAddress = async (
	id: number,
	updates: UpdateShippingAddressRequest
): Promise<ShippingAddressData> => {
	const { data } = await api.put<ShippingAddressResponse>(
		apiEndpoints.shippingAddresses.update(id),
		updates
	)
	return data.result
}

export const deleteShippingAddress = async (id: number): Promise<void> => {
	await api.delete(apiEndpoints.shippingAddresses.delete(id))
}

export const setDefaultShippingAddress = async (id: number): Promise<ShippingAddressData> => {
	const { data } = await api.patch<ShippingAddressResponse>(
		apiEndpoints.shippingAddresses.setDefault(id)
	)
	return data.result
}
