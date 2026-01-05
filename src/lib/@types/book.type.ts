import {
	Author,
	Pagination,
	SellerListingsResult,
	SellerProfile,
} from '@/lib/@types'

export type Book = {
	id: number
	title: string
	isbn: string
	publisher: string
	publicationDate: string
	pageCount: number
	language: string
	description: string
	coverImageUrl: string
	authors: Author[]
	categories: {
		id: number
		name: string
		slug: string
		description: string
	}[]
	price: number
	finalPrice: number
	discount?: {
		type: 'PERCENT' | 'FIXED'
		value: number
	}
	currency: string
	seller: SellerProfile
}

export interface BooksResult {
	pagination: Pagination
	data: Book[]
}

export interface GetBooksParams {
	q?: string
	author_id?: string
	category_id?: number
	page?: number
	limit?: number
}

export type BookListingDto = {
	title: string
	author: string
	isbn?: string
	publisher: string
	publishYear: number
	category: string
	condition: string
	price: number
	stock: number
	description: string
	images: File[]
	status?: ListingStatus
}

export type BulkBookUploadDto = {
	title: string
	author: string
	isbn?: string
	publisher: string
	publishYear: number
	category: string
	condition: string
	price: number
	stock: number
	description: string
}

export type BulkBookUploadResponse = BookListingsResponse

/**
 * Listing status enum aligned with backend (vision/AUDIT.md Decision 6)
 * UPPERCASE format to match Java enums
 */
export type ListingStatus = 
	| 'DRAFT'      // Not yet published
	| 'ACTIVE'     // Available for sale
	| 'PAUSED'     // Temporarily paused by seller
	| 'SOLD_OUT'   // No stock available (auto-set when quantity = 0)
	| 'INACTIVE'   // Temporarily disabled by seller
	| 'REMOVED'    // Soft deleted

export type BookListing = {
	id: string
	sellerId: number
	title: string
	author: string
	isbn?: string
	publisher: string
	publishYear: number
	category: string
	condition: string
	conditionNotes?: string
	price: number
	originalPrice?: number
	stock: number
	sold: number
	views?: number
	favorites?: number
	description: string
	images: string[]
	status: ListingStatus
	createdAt: Date
	updatedAt: Date
}

export type BookListingResponse = {
	code: number
	message: string
	result: BookListing
}

export type BookListingsResponse = {
	code: number
	message: string
	result: BookListing[]
}

export type PaginatedBookListingsResponse = {
	code: number
	message: string
	result: SellerListingsResult
}

export interface RecommendedBook {
	id: string
	title: string
	author: string
	coverUrl: string
	reason?: string // lý do gợi ý (optional)
}
