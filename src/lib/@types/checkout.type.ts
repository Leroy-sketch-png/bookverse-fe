/**
 * Checkout types aligned with Vision 2.0 (vision/API_CONTRACTS.md)
 */

import { Cart } from './cart.type'
import { OrderStatus, PaymentStatus } from '@/lib/enums'

// ─────────────────────────────────────────────────────────────────────────────
// Shipping Address (Vision 2.0)
// ─────────────────────────────────────────────────────────────────────────────

export type ShippingAddressData = {
	id: number
	userId: number
	fullName: string
	phoneNumber: string
	addressLine1: string
	addressLine2?: string | null
	city: string
	provinceId?: number | null
	district?: string | null
	districtId?: number | null
	ward?: string | null
	wardCode?: string | null
	postalCode: string
	country: string
	note?: string | null
	isDefault: boolean
	createdAt: string
	updatedAt: string
}

export type CreateShippingAddressRequest = {
	fullName: string
	phoneNumber: string
	addressLine1: string
	addressLine2?: string
	city: string
	provinceId?: number
	district?: string
	districtId?: number
	ward?: string
	wardCode?: string
	postalCode: string
	country: string
	note?: string
	isDefault?: boolean
}

export type UpdateShippingAddressRequest = Partial<CreateShippingAddressRequest>

// ─────────────────────────────────────────────────────────────────────────────
// Checkout Session (Vision 2.0)
// ─────────────────────────────────────────────────────────────────────────────

export type CheckoutSession = {
	sessionId: number
	cart: Cart
	shippingAddresses: ShippingAddressData[]
	selectedAddressId?: number | null
	voucher?: AppliedVoucher | null
	expiresAt: string
}

export type AppliedVoucher = {
	code: string
	discountType: 'PERCENTAGE' | 'FIXED_AMOUNT'
	discountValue: number
	discountAmount: number
}

export type CreateCheckoutSessionRequest = {
	cartId?: number // optional - uses current user's cart if not provided
}

export type CreateCheckoutSessionResponse = {
	code: number
	result: CheckoutSession
}

// Apply Voucher to Checkout
// Note: ApplyVoucherRequest and ApplyVoucherResponse are in cart.type.ts
// Use those for voucher operations on cart

// Update Checkout Session (set shipping address)
export type UpdateCheckoutRequest = {
	shippingAddressId?: number
	// Or create new address inline
	shippingAddress?: CreateShippingAddressRequest & {
		saveForFuture?: boolean
	}
}

export type UpdateCheckoutResponse = {
	code: number
	result: CheckoutSession
}

// Complete Checkout (create payment intent)
export type CompleteCheckoutRequest = {
	paymentMethod: 'stripe'
}

export type PaymentIntent = {
	id: string
	clientSecret: string
	amount: number
	currency?: string
	status?: string
	publishableKey?: string
}

export type CompleteCheckoutResponse = {
	code: number
	result: {
		orderId: number
		orderNumber: string
		demoMode?: boolean // When true, skip Stripe verification
		paymentIntent: PaymentIntent
	}
}

// Order Confirmation (after successful payment) — Vision 2.0 structure
export type OrderConfirmation = {
	id: number
	orderNumber: string
	status: OrderStatus
	items: Array<{
		id: number
		listing: {
			id: number
			book: {
				title: string
				coverImage: string
			}
			condition: string
		}
		quantity: number
		priceAtPurchase: number
	}>
	summary: {
		subtotal: number
		discount: number
		shipping: number
		total: number
	}
	shipping: {
		address: ShippingAddressData
	}
	paymentStatus: PaymentStatus
	createdAt: string
	/** Estimated delivery date (ISO string). If not provided, fallback to createdAt + 3-5 days. */
	estimatedDelivery?: string
}

export type OrderConfirmationResponse = {
	code: number
	result: OrderConfirmation
}

// Shipping Address API Responses
export type ShippingAddressListResponse = {
	code: number
	result: ShippingAddressData[]
}

export type ShippingAddressResponse = {
	code: number
	result: ShippingAddressData
}
