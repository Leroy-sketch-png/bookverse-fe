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
 * External link from Open Library enrichment
 */
export interface ExternalLink {
	title: string
	url: string
}

/**
 * Book metadata - the book itself, not for sale
 * Includes Open Library enrichment fields for rich discovery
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

	// ═══════════════════════════════════════════════════════════════════════════
	// OPEN LIBRARY ENRICHMENT (Vision 2.0)
	// ═══════════════════════════════════════════════════════════════════════════

	/** Granular tags for filtering: ["Romance", "Historical Fiction"] */
	tags?: string[]

	/** Famous opening line: "It is a truth universally acknowledged..." */
	firstLine?: string | null

	/** Story locations: ["England", "Derbyshire"] */
	subjectPlaces?: string[]

	/** Characters: ["Elizabeth Bennet", "Mr. Darcy"] */
	subjectPeople?: string[]

	/** Time periods: ["19th century"] */
	subjectTimes?: string[]

	/** External links: Wikipedia, Britannica, etc. */
	externalLinks?: ExternalLink[]

	/** Open Library Edition ID */
	openLibraryId?: string | null

	/** Goodreads ID for linking */
	goodreadsId?: string | null

	/** Average rating (from reviews) */
	averageRating?: number

	/** Total number of reviews */
	totalReviews?: number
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
// Book Card (Marketplace aggregation for search results)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Book card data - aggregated across all sellers
 * 
 * MARKETPLACE PATTERN:
 * - Shows "from $X" (minPrice) + "N sellers" (totalListings)
 * - Clicking goes to /books/:id to compare sellers
 * - NOT a single listing - this represents the BOOK with seller aggregation
 */
export interface BookCard {
	id: number
	title: string
	isbn: string
	authors: Author[]
	categories: Category[]
	coverUrl: string | null
	
	// MARKETPLACE FIELDS — aggregated across all active listings
	minPrice: number | null
	maxPrice: number | null
	currency: string | null
	totalListings: number
	
	// Book-level ratings
	averageRating: number | null
	totalReviews: number | null
}

/**
 * Paginated result for book cards (search results, homepage sections)
 */
export type BookCardsResult = PaginatedResult<BookCard>

// ─────────────────────────────────────────────────────────────────────────────
// Seller Info
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Compact seller info for listing cards
 * username is the URL-safe identifier for /seller/{username} links
 */
export interface SellerCompact {
	id: number
	username: string  // URL slug for seller profile links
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
 * Note: Backend returns views/soldCount as flat fields, not nested in stats
 */
export interface ListingDetail extends Omit<Listing, 'book' | 'seller' | 'stats'> {
	book: BookMeta
	seller: SellerDetail
	sellerNote?: string
	description?: string
	views: number
	soldCount: number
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
// ─────────────────────────────────────────────────────────────────────────────
// Legacy Types (for gradual migration)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * @deprecated LEGACY FLAT TYPE - Use `Listing` instead
 *
 * ═══════════════════════════════════════════════════════════════════════════
 * MIGRATION GUIDE
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * BookListing is a FLAT structure from legacy code. The Vision-compliant
 * `Listing` type uses NESTED structures that match the backend API exactly.
 *
 * FIELD MAPPING:
 * ─────────────────────────────────────────────────────────────────────────
 * | BookListing (OLD)       | Listing (NEW)                             |
 * |─────────────────────────|───────────────────────────────────────────|
 * | listing.title           | listing.book.title                        |
 * | listing.author          | listing.book.authors[0]?.name             |
 * | listing.isbn            | listing.book.isbn                         |
 * | listing.publisher       | listing.book.publisher                    |
 * | listing.category        | listing.book.categories[0]?.name          |
 * | listing.images[0]       | listing.book.coverImage                   |
 * | listing.sold            | listing.stats.soldCount                   |
 * | listing.views           | listing.stats.views                       |
 * | listing.favorites       | listing.stats.favorites                   |
 * | listing.stock           | listing.quantity                          |
 * | listing.originalPrice   | listing.originalPrice                     |
 * | listing.price           | listing.finalPrice                        |
 * ─────────────────────────────────────────────────────────────────────────
 *
 * WHY MIGRATE:
 * - Backend returns nested structure, flat type requires transform functions
 * - Transform functions add bugs, maintenance burden, and runtime overhead
 * - Vision 2.0 specifies nested structure as canonical
 *
 * HOW TO MIGRATE A COMPONENT:
 * 1. Change type annotation from BookListing to Listing
 * 2. Update all property accesses using the mapping above
 * 3. Remove any transform function calls
 * 4. Test thoroughly
 *
 * COMPONENTS STILL USING BookListing (as of Jan 2026):
 * - ProductsTab.tsx (seller dashboard)
 * - getMyListings() returns transformed BookListing[]
 *
 * @see Listing for the correct Vision-compliant type
 * @see transformListingApiToBookListing() in services/seller.ts for the bridge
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
// MARKETPLACE: Book Detail with All Listings
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Price range across all active listings for a book
 */
export interface PriceRange {
	min: number
	max: number
	currency: string
}

/**
 * Compact seller info for listing previews
 * Matches backend BookDetailResponse.SellerCompact
 */
export interface SellerCompactPreview {
	id: number
	username: string // URL slug for /seller/{username} links
	name: string
	avatar: string | null
	isPro: boolean
	rating: number | null
}

/**
 * Listing preview for book detail page (compare sellers)
 * Matches backend BookDetailResponse.ListingPreview
 */
export interface ListingPreview {
	id: number
	seller: SellerCompactPreview
	price: number
	originalPrice?: number
	finalPrice: number
	condition: string
	quantity: number
	createdAt: string
}

/**
 * Complete book detail with ALL available listings from ALL sellers
 * This is the MARKETPLACE view - compare sellers for the same book
 * Matches backend BookDetailResponse
 */
export interface BookDetail {
	id: number
	title: string
	isbn: string
	publisher?: string
	publicationDate?: string
	pageCount?: number
	language?: string
	description?: string
	coverImageUrl?: string
	authors?: { id: number; name: string }[]
	categories?: { id: number; name: string; slug?: string }[]
	tags?: string[]
	firstLine?: string
	subjectPlaces?: string[]
	subjectPeople?: string[]
	subjectTimes?: string[]
	externalLinks?: { title: string; url: string }[]
	/** Table of contents - chapter titles for book preview */
	tableOfContents?: { label: string; title: string }[]
	openLibraryId?: string
	goodreadsId?: string
	/** Google Books ID for cross-platform linking */
	googleBooksId?: string
	
	/** Average rating across all reviews */
	averageRating?: number
	/** Total review count */
	totalReviews?: number
	
	/** Price range across all sellers */
	priceRange: PriceRange | null
	
	/** All active listings from different sellers */
	listings: ListingPreview[]
	
	/** Total count of active listings */
	totalListings: number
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
