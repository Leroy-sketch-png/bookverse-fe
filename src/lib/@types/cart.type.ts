/**
 * Cart types aligned with Vision 2.0 (vision/API_CONTRACTS.md)
 */

import { BookCondition } from '@/lib/enums'

// ─────────────────────────────────────────────────────────────────────────────
// Cart Item Listing (nested in cart item)
// ─────────────────────────────────────────────────────────────────────────────

export interface CartItemListing {
	id: number
	book: {
		title: string
		coverImage: string
	}
	price: number
	finalPrice: number
	quantity: number // available stock
	condition: BookCondition
	seller: {
		id: number
		name: string
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// Cart Item
// ─────────────────────────────────────────────────────────────────────────────

export interface CartItem {
	id: number
	listing: CartItemListing
	quantity: number // quantity in cart
}

// ─────────────────────────────────────────────────────────────────────────────
// Cart Summary (nested financial data)
// ─────────────────────────────────────────────────────────────────────────────

export interface CartSummary {
	subtotal: number
	discount: number
	total: number
}

// ─────────────────────────────────────────────────────────────────────────────
// Voucher
// ─────────────────────────────────────────────────────────────────────────────

export interface CartVoucher {
	code: string
	discountType: 'PERCENTAGE' | 'FIXED_AMOUNT'
	discountValue: number
}

// ─────────────────────────────────────────────────────────────────────────────
// Core Cart Type (Vision 2.0)
// ─────────────────────────────────────────────────────────────────────────────

export interface Cart {
	id: number
	cartItems: CartItem[]
	summary: CartSummary
	voucher: CartVoucher | null
	itemCount: number
}

// ─────────────────────────────────────────────────────────────────────────────
// API Request Types
// ─────────────────────────────────────────────────────────────────────────────

export interface AddToCartRequest {
	listingId: number
	quantity: number
}

export interface UpdateCartItemRequest {
	quantity: number
}

export interface ApplyVoucherRequest {
	code: string
}

// ─────────────────────────────────────────────────────────────────────────────
// API Response Types
// ─────────────────────────────────────────────────────────────────────────────

export interface CartResponse {
	code: number
	message?: string
	result: Cart
}

// All cart mutations return the full updated cart
export type AddToCartResponse = CartResponse
export type UpdateCartItemResponse = CartResponse
export type RemoveCartItemResponse = CartResponse
export type ApplyVoucherResponse = CartResponse
export type RemoveVoucherResponse = CartResponse

// ─────────────────────────────────────────────────────────────────────────────
// Legacy Types (for gradual migration)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * @deprecated Use Cart instead
 */
export interface LegacyCart {
	id: number
	userId: number
	cartItems: Array<{
		id: number
		listingId: number
		quantity: number
		price: number
		listing: {
			id: number
			bookMetaId: number
			bookTitle: string
			price: number
			condition: string
			quantity: number
			sellerId: number
			sellerName: string
			photos: Array<{ url: string; isPrimary: boolean }>
		}
	}>
	totalPrice: number
	discount: number
	voucher: CartVoucher | null
}

