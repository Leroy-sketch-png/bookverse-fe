import { apiEndpoints } from '@/configs/apis'
import {
	ClearAllCollectionResponse,
	CreateCollectionDto,
	CreateCollectionResponse,
	DeleteBookOfCollectionDto,
	DeleteBookOfCollectionResponse,
	DeleteCollectionDto,
	DeleteCollectionResponse,
	GetCollectionOfWishlistDto,
	GetCollectionOfWishlistResponse,
	GetWishlistResponse,
	WishlistApiResponse,
	WishlistItemApiResponse,
	WishlistCheckResponse,
	WishlistCountResponse,
	WishlistItem,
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
// Legacy Collection-based Wishlist (deprecated)
// ─────────────────────────────────────────────────────────────────────────────

export const getWishlist = async () => {
	const response = await api.get<GetWishlistResponse>(
		apiEndpoints.wishlist.getWishlist,
	)
	return response.data
}

export const createCollection = async (dto: CreateCollectionDto) => {
	const response = await api.post<CreateCollectionResponse>(
		apiEndpoints.wishlist.createCollection,
		{
			...dto,
		},
	)
	return response.data
}

export const clearAllCollections = async () => {
	const response = await api.delete<ClearAllCollectionResponse>(
		apiEndpoints.wishlist.clearAllCollections,
	)
	return response.data
}

export const deleteCollection = async (dto: DeleteCollectionDto) => {
	const { collectionId } = dto
	const response = await api.delete<DeleteCollectionResponse>(
		apiEndpoints.wishlist.deleteCollection(collectionId),
	)
	return response.data
}

export const getCollectionOfWishlist = async (
	dto: GetCollectionOfWishlistDto,
) => {
	const { collectionId } = dto
	const response = await api.get<GetCollectionOfWishlistResponse>(
		apiEndpoints.wishlist.getCollectionOfWishlist(collectionId),
	)
	return response.data
}

export const deleteBookOfCollection = async (
	dto: DeleteBookOfCollectionDto,
) => {
	const { collectionId, listingId } = dto
	const response = await api.patch<DeleteBookOfCollectionResponse>(
		apiEndpoints.wishlist.deleteBookOfCollection(collectionId, listingId),
		{
			collectionId,
			listingId,
		},
	)
	return response.data
}
