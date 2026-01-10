/**
 * Wishlist types — Vision 2.0
 * 
 * NOTE: Backend returns ListingSummaryResponse (FLAT structure)
 * NOT ListingResponse (nested structure). Don't confuse these!
 */

import { BookCondition, ListingStatus } from '@/lib/enums'
import { Category } from './category.type'

// ─────────────────────────────────────────────────────────────────────────────
// Listing Summary (FLAT structure from backend WishlistItemDTO.listing)
// Renamed to WishlistListingSummary to avoid collision with moderation.type
// ─────────────────────────────────────────────────────────────────────────────

export interface WishlistListingSummary {
	id: number
	displayTitle: string      // Pre-resolved title (titleOverride || bookTitle)
	price: number
	currency: string
	mainPhotoUrl: string | null  // First photo URL
	condition: BookCondition
	sellerName: string
	sellerId: number
	category: Category | null
	status: ListingStatus
	inStock: boolean
	likes: number
	soldCount: number
}

// ─────────────────────────────────────────────────────────────────────────────
// Wishlist Item (matches backend WishlistItemDTO)
// ─────────────────────────────────────────────────────────────────────────────

export interface WishlistItem {
	id: number
	listing: WishlistListingSummary
	addedAt: string
	priceAtAddition: number
	currentPrice: number
	priceDrop: number
	priceDropPercentage: number
	inStock: boolean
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
