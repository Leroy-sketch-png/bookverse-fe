/**
 * Book lookup types for ISBN auto-fill feature.
 * 
 * Uses multi-source enrichment from OpenLibrary + Google Books.
 * Categories are normalized to our canonical 10 categories.
 */

export type RichBookData = {
	title: string
	isbn: string
	description: string | null
	publisher: string | null
	publishedDate: string | null
	numberOfPages: number
	coverUrl: string | null
	authors: string[]
	categories: string[]
	// Rich metadata (Open Library specific)
	firstLine: string | null
	subjectPlaces: string[]
	subjectPeople: string[]
	subjectTimes: string[]
	externalLinks: string[]
	openLibraryId: string | null
	goodreadsId: string | null
}

export type EnrichedBookResult = {
	found: boolean
	data: RichBookData | null
	qualityScore: number // 0-100, higher = more complete data
	primarySource: 'OPEN_LIBRARY' | 'GOOGLE_BOOKS' | 'NONE'
	mergedFromMultipleSources: boolean
}

export type BookLookupResponse = {
	code: number
	result: EnrichedBookResult
	message: string
}

/**
 * Market price statistics for a book.
 * Used to show price suggestions when creating a listing.
 */
export type PriceStats = {
	minPrice: number
	maxPrice: number
	avgPrice: number
	totalListings: number
	currency: string
}

export type PriceStatsResponse = {
	code: number
	result: PriceStats | null
	message: string
}
