import { Book } from '@/lib/@types/book.type'

export type SellerOrder = {
	id: string
	orderNumber: string
	status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
	buyerName: string
	buyerEmail: string
	shippingAddress: {
		street: string
		city: string
		state: string
		zipCode: string
	}
	books: Array<{
		listingId: string
		title: string
		image: string
		quantity: number
		price: number
	}>
	totalPrice: number
	trackingNumber?: string
	shippedAt?: Date
	createdAt: Date
	updatedAt: Date
}

export type SellerOrdersResponse = {
	code: number
	message: string
	result: SellerOrder[]
}

export type UpdateOrderStatusDto = {
	status: 'processing' | 'shipped'
	trackingNumber?: string
}

export type UpdateOrderStatusResponse = {
	code: number
	message: string
	result: SellerOrder
}
// Paginated Orders Types
export type SellerOrdersParams = {
	page?: number
	limit?: number
	search?: string
	status?:
		| 'all'
		| 'pending'
		| 'processing'
		| 'shipped'
		| 'delivered'
		| 'cancelled'
	sortBy?: 'createdAt' | 'totalPrice' | 'orderNumber'
	sortOrder?: 'asc' | 'desc'
	dateRange?: '7d' | '30d' | '3mo' | 'all'
}

export type PaginatedSellerOrdersResponse = {
	code: number
	message: string
	result: {
		orders: SellerOrder[]
		pagination: {
			total: number
			page: number
			limit: number
			has_next: boolean
		}
	}
}

export type OrderStatus =
	| 'pending'
	| 'processing'
	| 'shipped'
	| 'delivered'
	| 'cancelled'

export interface Discount {
	type: 'fixed' | 'percentage'
	value: number
}

export interface ShippingAddress {
	fullName: string
	phone: string
	street: string
	ward?: string
	district: string
	city: string
	note?: string
}

export interface OrderBookItem {
	id: string
	book: Book
	quantity: number
}

export interface Order {
	id: string
	orderNumber: string
	createdAt: string // ISO string from backend
	status: OrderStatus

	items: OrderBookItem[]

	totalAmount: number
	finalAmount: number
	discount?: Discount

	shippingAddress: ShippingAddress
}

// ─────────────────────────────────────────────────────────────────────────────
// Buyer Order Types (per vision/features/buyer-flow.md §5)
// ─────────────────────────────────────────────────────────────────────────────

export type BuyerOrderItem = {
	id: number
	listing: {
		id: number
		bookTitle: string
		price: number
		photos: Array<{ url: string; isPrimary: boolean }>
	}
	quantity: number
	priceAtPurchase: number
}

export type BuyerOrderTimeline = {
	status: string
	timestamp: string
	note: string
}

export type BuyerOrder = {
	id: string
	orderNumber: string
	status: OrderStatus
	items: BuyerOrderItem[]
	subtotal: number
	discount: number
	shippingFee: number
	total: number
	paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded'
	shippingAddress: {
		fullName: string
		phoneNumber: string
		addressLine1: string
		addressLine2?: string
		city: string
		postalCode: string
		country: string
	}
	timeline?: BuyerOrderTimeline[]
	trackingNumber?: string | null
	estimatedDelivery?: string | null
	createdAt: string
	updatedAt?: string
}

export type BuyerOrdersParams = {
	page?: number
	limit?: number
	status?: OrderStatus | 'all'
}

export type BuyerOrdersResponse = {
	code: number
	result: {
		items: BuyerOrder[]
		page: number
		limit: number
		totalItems: number
		totalPages: number
		hasNext: boolean
		hasPrev: boolean
	}
}

export type BuyerOrderResponse = {
	code: number
	result: BuyerOrder
}

export type CancelOrderRequest = {
	reason: string
}

export type CancelOrderResponse = {
	code: number
	result: {
		success: boolean
		message: string
	}
}
