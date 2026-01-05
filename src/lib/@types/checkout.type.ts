import { Cart, CartItem } from './cart.type'

// Shipping Address (aligned with MSW mock structure)
export type ShippingAddressData = {
	id: number
	userId: number
	fullName: string
	phoneNumber: string
	addressLine1: string
	addressLine2?: string | null
	city: string
	postalCode: string
	country: string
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
	postalCode: string
	country: string
	isDefault?: boolean
}

export type UpdateShippingAddressRequest = Partial<CreateShippingAddressRequest>

// Checkout Session (per vision/features/buyer-flow.md §4)
export type CheckoutSession = {
	sessionId: string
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
	discountAmount: number // calculated discount in currency
}

export type CreateCheckoutSessionRequest = {
	cartId?: number // optional - uses current user's cart if not provided
}

export type CreateCheckoutSessionResponse = {
	code: number
	result: CheckoutSession
}

// Apply Voucher to Checkout
export type ApplyVoucherRequest = {
	code: string
}

export type ApplyVoucherResponse = {
	code: number
	result: {
		voucher: AppliedVoucher
		newTotal: number
	}
}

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
	paymentMethod: 'stripe' // only stripe for now
}

export type PaymentIntent = {
	clientSecret: string
	amount: number
}

export type CompleteCheckoutResponse = {
	code: number
	result: {
		orderId: string
		orderNumber: string
		paymentIntent: PaymentIntent
	}
}

// Order Confirmation (after successful payment)
export type OrderConfirmation = {
	id: string
	orderNumber: string
	status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
	items: Array<{
		id: number
		listing: {
			id: number
			bookTitle: string
			price: number
			photos: Array<{ url: string; isPrimary: boolean }>
		}
		quantity: number
		priceAtPurchase: number
	}>
	subtotal: number
	discount: number
	shippingCost: number
	total: number
	shippingAddress: ShippingAddressData
	paymentStatus: 'pending' | 'completed' | 'failed' | 'refunded'
	createdAt: string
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
