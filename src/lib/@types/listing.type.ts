/**
 * Listing types aligned with Vision 2.0 (vision/API_CONTRACTS.md)
 *
 * Architecture:
 * - Listing = A seller's offer to sell a book (price, condition, quantity)
 * - BookMeta = The book itself (title, ISBN, authors, description)
 * - Same book can have multiple listings from different sellers
 */

import { BookCondition, ListingStatus } from '@/lib/enums'
import { PaginatedResult } from './common.type'
import { Author } from './author.type'
import { Category } from './category.type'

// Re-export for convenience
export type { Author } from './author.type'
export type { Category } from './category.type'

// ─────────────────────────────────────────────────────────────────────────────
// Book Metadata (the book itself)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Book metadata - the book itself, not for sale
 */
export interface BookMeta {
	id: number
	title: string
	authors: Author[]
	isbn: string
	coverImage: string
	description?: string
	publisher?: string
	publishedYear?: number
	pages?: number
	language?: string
}

/**
 * Compact book info for listing cards
 */
export interface BookMetaCompact {
	id: number
	title: string
	authors: Author[]
	isbn: string
	coverImage: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Seller Info
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Compact seller info for listing cards
 */
export interface SellerCompact {
	id: number
	name: string
	avatar: string | null
	isPro: boolean
	rating: number
}

/**
 * Extended seller info for listing details
 */
export interface SellerDetail extends SellerCompact {
	totalSales: number
	responseTime: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Listing Stats
// ─────────────────────────────────────────────────────────────────────────────

export interface ListingStats {
	views: number
	favorites: number
	soldCount: number
}

// ─────────────────────────────────────────────────────────────────────────────
// Listing Types
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Listing card - for search results and grids
 */
export interface Listing {
	id: number
	book: BookMetaCompact
	category: Category
	seller: SellerCompact
	price: number
	originalPrice?: number
	finalPrice: number
	condition: BookCondition
	quantity: number
	photos: string[]
	stats: ListingStats
	createdAt: string
}

/**
 * Full listing detail - for product page
 */
export interface ListingDetail extends Omit<Listing, 'book' | 'seller'> {
	book: BookMeta
	seller: SellerDetail
	sellerNote?: string
	reviews: {
		average: number
		count: number
		distribution: Record<string, number>
	}
	relatedListings: ListingCompact[]
	updatedAt: string
}

/**
 * Compact listing for related items
 */
export interface ListingCompact {
	id: number
	book: {
		title: string
		coverImage: string
	}
	price: number
	condition: BookCondition
}

// ─────────────────────────────────────────────────────────────────────────────
// Listing API Types
// ─────────────────────────────────────────────────────────────────────────────

export interface GetListingsParams {
	page?: number
	limit?: number
	q?: string
	category?: string
	/** @deprecated Use category (slug string) instead. Kept for backwards compatibility. */
	category_id?: number
	condition?: BookCondition | BookCondition[]
	minPrice?: number
	maxPrice?: number
	sellerId?: number
	sortBy?: 'newest' | 'price_asc' | 'price_desc' | 'popular'
}

export interface CreateListingRequest {
	bookMetaId: number
	price: number
	condition: BookCondition
	quantity: number
	categoryId: number
	sellerNote?: string
	photos: string[]
}

export interface UpdateListingRequest {
	price?: number
	quantity?: number
	sellerNote?: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Paginated Responses
// ─────────────────────────────────────────────────────────────────────────────

export type ListingsResult = PaginatedResult<Listing>

// ─────────────────────────────────────────────────────────────────────────────
// Legacy Types (for gradual migration)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * @deprecated Use Listing instead
 */
export type BookListing = {
	id: number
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

// ─────────────────────────────────────────────────────────────────────────────
// Type Aliases (for service layer compatibility)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * @deprecated Use Listing instead
 */
export type Book = Listing

/**
 * @deprecated Use ListingsResult instead
 */
export type BooksResult = ListingsResult

/**
 * @deprecated Use GetListingsParams instead
 */
export type GetBooksParams = GetListingsParams
