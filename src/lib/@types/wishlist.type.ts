/**
 * Wishlist types — Vision 2.0
 */

import { BookCondition } from '@/lib/enums'

// ─────────────────────────────────────────────────────────────────────────────
// Wishlist Item
// ─────────────────────────────────────────────────────────────────────────────

export interface WishlistItem {
	id: number
	listing: {
		id: number
		book: {
			title: string
			coverImage: string
		}
		price: number
		condition: BookCondition
		quantity: number
	}
	addedAt: string
}

// ─────────────────────────────────────────────────────────────────────────────
// API Requests
// ─────────────────────────────────────────────────────────────────────────────

export interface AddToWishlistRequest {
	listingId: number
}

// ─────────────────────────────────────────────────────────────────────────────
// API Responses
// ─────────────────────────────────────────────────────────────────────────────

export interface WishlistResponse {
	code: number
	result: {
		items: WishlistItem[]
		meta: {
			totalItems: number
		}
	}
}

export interface AddToWishlistResponse {
	code: number
	result: {
		id: number
		listingId: number
		addedAt: string
	}
}

export interface RemoveFromWishlistResponse {
	code: number
	message: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Type Aliases (for service layer compatibility)
// ─────────────────────────────────────────────────────────────────────────────

export type WishlistApiResponse = WishlistResponse
export type WishlistItemApiResponse = AddToWishlistResponse
export type WishlistCheckResponse = {
	code: number
	result: {
		isWishlisted: boolean
	}
}
export type WishlistCountResponse = {
	code: number
	result: {
		count: number
	}
}
