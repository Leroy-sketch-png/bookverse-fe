/**
 * Book lookup service for ISBN auto-fill.
 * 
 * Fetches enriched book data from multi-source backend (OpenLibrary + Google Books).
 * Used in seller listing form for auto-filling book details.
 */

import { apiEndpoints } from '@/configs/apis'
import { api } from '@/lib/axios'
import type { BookLookupResponse, EnrichedBookResult } from '@/lib/@types'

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
