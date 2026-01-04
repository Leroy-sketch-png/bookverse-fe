import { Collection } from '@/lib/@types/collection.type'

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
