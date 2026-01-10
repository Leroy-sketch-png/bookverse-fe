import { apiEndpoints } from '@/configs/apis'
import {
	WishlistApiResponse,
	WishlistItemApiResponse,
	WishlistCheckResponse,
	WishlistCountResponse,
	WishlistResponse,
} from '@/lib/@types/wishlist.type'
import { api } from '@/lib/axios'

// ─────────────────────────────────────────────────────────────────────────────
// Simple Wishlist API (matches WishlistController)
// ─────────────────────────────────────────────────────────────────────────────

export const getWishlistItems = async (): Promise<WishlistResponse['result']> => {
	const { data } = await api.get<WishlistApiResponse>(apiEndpoints.wishlist.list)
	return data.result
}

export const addToWishlist = async (listingId: number): Promise<WishlistItemApiResponse['result']> => {
	const { data } = await api.post<WishlistItemApiResponse>(
		apiEndpoints.wishlist.add(listingId)
	)
	return data.result
}

export const removeFromWishlist = async (listingId: number): Promise<void> => {
	await api.delete(apiEndpoints.wishlist.remove(listingId))
}

export const checkWishlistStatus = async (
	listingId: number
): Promise<WishlistCheckResponse['result']> => {
	const { data } = await api.get<WishlistCheckResponse>(
		apiEndpoints.wishlist.check(listingId)
	)
	return data.result
}

export const getWishlistCount = async (): Promise<number> => {
	const { data } = await api.get<WishlistCountResponse>(apiEndpoints.wishlist.count)
	return data.result.count
}

// ─────────────────────────────────────────────────────────────────────────────
// Legacy aliases (for backward compatibility during migration)
// ─────────────────────────────────────────────────────────────────────────────

/** @deprecated Use getWishlistItems instead */
export const getWishlist = getWishlistItems

/** @deprecated Collections feature is not yet implemented */
export const clearAllCollections = async (): Promise<void> => {
	// Collections feature planned for future. No-op for now.
	console.warn('clearAllCollections is not yet implemented')
}

/** @deprecated Collections feature is not yet implemented */
export const deleteBookOfCollection = async (_bookId: number): Promise<void> => {
	// Collections feature planned for future. No-op for now.
	console.warn('deleteBookOfCollection is not yet implemented')
}
