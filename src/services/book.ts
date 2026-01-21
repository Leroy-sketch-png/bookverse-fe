/**
 * Book lookup service for ISBN auto-fill.
 * 
 * Fetches enriched book data from multi-source backend (OpenLibrary + Google Books).
 * Used in seller listing form for auto-filling book details.
 */

import { apiEndpoints } from '@/configs/apis'
import { api } from '@/lib/axios'
import type { BookLookupResponse, EnrichedBookResult, PriceStats, PriceStatsResponse } from '@/lib/@types'

/**
 * Lookup book by ISBN without creating in database.
 * Returns enriched data merged from OpenLibrary + Google Books.
 * 
 * @param isbn ISBN-10 or ISBN-13 (hyphens allowed, will be stripped server-side)
 * @returns EnrichedBookResult with book data and quality score
 */
export async function lookupBookByIsbn(isbn: string): Promise<EnrichedBookResult> {
	const cleanIsbn = isbn.replace(/[\s-]/g, '') // Remove hyphens and spaces
	const { data } = await api.get<BookLookupResponse>(apiEndpoints.book.lookupByIsbn(cleanIsbn))
	return data.result
}

/**
 * Get market price stats for a book by ISBN.
 * Returns min/max/avg prices from active listings in our marketplace.
 * Used to show price suggestions to sellers when creating a listing.
 * 
 * @param isbn ISBN-10 or ISBN-13 (hyphens allowed)
 * @returns PriceStats or null if no listings exist
 */
export async function getBookPriceStats(isbn: string): Promise<PriceStats | null> {
	const cleanIsbn = isbn.replace(/[\s-]/g, '')
	const { data } = await api.get<PriceStatsResponse>(apiEndpoints.book.priceStats(cleanIsbn))
	// TanStack Query requires non-undefined returns
	return data.result ?? null
}
