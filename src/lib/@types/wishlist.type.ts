import { Collection } from '@/lib/@types/collection.type'

// ─────────────────────────────────────────────────────────────────────────────
// Simple Wishlist (per backend WishlistController)
// ─────────────────────────────────────────────────────────────────────────────

export type WishlistItem = {
	id: number
	listingId: number
	title: string
	coverImageUrl: string
	price: number
	originalPrice?: number
	condition: string
	sellerName: string
	addedAt: string
	priceAtAddition?: number
}

export type WishlistResponse = {
	items: WishlistItem[]
	totalFavorites: number
	page: number
	totalPages: number
}

export type WishlistApiResponse = {
	code: number
	result: WishlistResponse
}

export type WishlistItemApiResponse = {
	code: number
	result: WishlistItem
}

export type WishlistCheckResponse = {
	code: number
	result: {
		inWishlist: boolean
		wishlistItemId?: number
		addedAt?: string
	}
}

export type WishlistCountResponse = {
	code: number
	result: {
		count: number
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// Legacy Collection-based Wishlist (deprecated)
// ─────────────────────────────────────────────────────────────────────────────

export type Wishlist = {
	id: number
	totalBooks: number
	totalCollections: number
	collections: Collection[]
	createdAt: Date
	updatedAt: Date
}

export type GetWishlistResponse = {
	code: number
	message: string
	result: Wishlist
}

export type CreateCollectionDto = {
	title: string
	description?: string
}

export type CreateCollectionResponse = {
	code: number
	message: string
	result: Collection
}

export type ClearAllCollectionResponse = {
	code: number
	message: number
	result: any
}

export type DeleteCollectionDto = {
	collectionId: string
}

export type DeleteCollectionResponse = {
	code: number
	message: number
	result: any
}

export type GetCollectionOfWishlistDto = {
	collectionId: number
}

export type GetCollectionOfWishlistResponse = {
	code: number
	message: string
	result: Collection
}

export type DeleteBookOfCollectionDto = {
	bookId: number
	collectionId: number
}

export type DeleteBookOfCollectionResponse = {
	code: number
	message: string
	result: Collection
}
