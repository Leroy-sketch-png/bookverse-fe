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
} from '@/lib/@types/wishlist.type'
import { api } from '@/lib/axios'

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
	const { collectionId, bookId } = dto
	const response = await api.patch<DeleteBookOfCollectionResponse>(
		apiEndpoints.wishlist.deleteBookOfCollection(collectionId, bookId),
		{
			collectionId,
			bookId,
		},
	)
	return response.data
}
