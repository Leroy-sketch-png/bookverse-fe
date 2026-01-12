/**
 * Order types aligned with Vision 2.0 (vision/API_CONTRACTS.md)
 */

import { OrderStatusEnum, PaymentStatusEnum } from '@/lib/enums'
import { PaginatedResult, PaginationMeta } from './common.type'

// ─────────────────────────────────────────────────────────────────────────────
// Order Status (UPPERCASE)
// ─────────────────────────────────────────────────────────────────────────────

export type OrderStatus = `${OrderStatusEnum}`
export type PaymentStatus = `${PaymentStatusEnum}`

// ─────────────────────────────────────────────────────────────────────────────
// Shipping Address
// ─────────────────────────────────────────────────────────────────────────────

export interface ShippingAddress {
	fullName: string
	phone: string
	addressLine1: string
	addressLine2?: string
	ward?: string
	district: string
	city: string
	postalCode?: string
	country?: string
	note?: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Order Summary (nested financial data)
// ─────────────────────────────────────────────────────────────────────────────

export interface OrderSummary {
	subtotal: number
	shipping: number
	discount: number
	total: number
}

// ─────────────────────────────────────────────────────────────────────────────
// Order Item
// Backend: OrderItemDTO.java returns NESTED structure (listing.book.title)
// Vision: API_CONTRACTS.md line 794 confirms nested structure
// ─────────────────────────────────────────────────────────────────────────────

export interface OrderItemListing {
	id: number
	book: {
		title: string
		coverImage: string
	}
	condition: string
}

export interface OrderItem {
	id: number
	listing: OrderItemListing
	quantity: number
	priceAtPurchase: number
}

// ─────────────────────────────────────────────────────────────────────────────
// Order Timeline
// ─────────────────────────────────────────────────────────────────────────────

export interface OrderTimeline {
	status: OrderStatus
	timestamp: string
	note: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Shipping Info
// ─────────────────────────────────────────────────────────────────────────────

export interface OrderShipping {
	address: ShippingAddress
	carrier?: string
	trackingNumber?: string
	trackingUrl?: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Core Order Types (Vision 2.0)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Order for buyer view
 */
export interface Order {
	id: number
	orderNumber: string
	status: OrderStatus
	seller: {
		id: number
		name: string
		avatar: string | null
	}
	items: OrderItem[]
	summary: OrderSummary
	paymentMethod: string
	paymentStatus: PaymentStatus
	shipping: OrderShipping
	timeline?: OrderTimeline[]
	estimatedDelivery?: string
	createdAt: string
	updatedAt?: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Seller Order Item
// Backend: SellerOrderItemResponse.java - FLAT structure
// ─────────────────────────────────────────────────────────────────────────────

export interface SellerOrderItem {
	listingId: string
	title: string
	image: string
	quantity: number
	price: number
}

/**
 * Order for seller view
 * Backend: SellerOrderResponse.java
 */
export interface SellerOrder {
	id: number
	orderNumber: string
	status: OrderStatus
	buyerName: string
	buyerEmail: string
	books: SellerOrderItem[]
	totalPrice: number
	trackingNumber?: string
	shippedAt?: string
	shippingAddress: ShippingAddress
	createdAt: string
	updatedAt?: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Order List Item (for order lists)
// ─────────────────────────────────────────────────────────────────────────────

export interface OrderListItem {
	id: number
	orderNumber: string
	status: OrderStatus
	seller: {
		id: number
		name: string
	}
	itemCount: number
	total: number
	createdAt: string
}

// ─────────────────────────────────────────────────────────────────────────────
// API Request/Response Types
// ─────────────────────────────────────────────────────────────────────────────

export interface CreateOrderRequest {
	items: Array<{
		listingId: number
		quantity: number
	}>
	shippingAddressId: number
	paymentMethod: string
	note?: string
	voucherCode?: string
}

export interface UpdateOrderStatusRequest {
	status: OrderStatus
	trackingNumber?: string
	carrier?: string
	note?: string
}

export interface CancelOrderRequest {
	reason: string
	note?: string
}

export interface OrdersParams {
	page?: number
	limit?: number
	status?: OrderStatus | 'all'
	sortBy?: 'createdAt' | 'total' | 'orderNumber'
	sortOrder?: 'asc' | 'desc'
}

// ─────────────────────────────────────────────────────────────────────────────
// API Responses
// ─────────────────────────────────────────────────────────────────────────────

export type OrdersResult = PaginatedResult<OrderListItem>

export interface OrderResponse {
	code: number
	message?: string
	result: Order
}

export interface SellerOrdersResponse {
	code: number
	message?: string
	result: {
		data: SellerOrder[]
		meta: PaginationMeta
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// Type Aliases (for service layer compatibility)
// ─────────────────────────────────────────────────────────────────────────────

// Buyer order types
export type BuyerOrder = Order
export type BuyerOrdersParams = OrdersParams
export type BuyerOrderResponse = OrderResponse
export type BuyerOrdersResponse = {
	code: number
	message?: string
	result: {
		data: Order[]
		meta: PaginationMeta
	}
}
export type CancelOrderResponse = OrderResponse

// ─────────────────────────────────────────────────────────────────────────────
// Legacy Types (for gradual migration)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * @deprecated Use Order instead
 */
export interface LegacyOrder {
	id: string
	orderNumber: string
	status: string
	items: Array<{
		productId: string
		title: string
		quantity: number
		price: number
		imageUrl: string
	}>
	subtotal: number
	shippingFee: number
	total: number
	paymentMethod: string
	paymentStatus: string
	shippingAddress: ShippingAddress
	createdAt: string
}

