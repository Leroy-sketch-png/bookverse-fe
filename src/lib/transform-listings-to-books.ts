/**
 * Transform Listings to Book Cards
 *
 * Marketplace sections show BOOKS, not individual listings.
 * This utility groups listings by book and computes aggregated pricing.
 *
 * Flow: Multiple listings → Group by book.id → BookCard with "from $X (N sellers)"
 */

import { Listing, BookCard } from '@/lib/@types'

/**
 * Transform an array of listings into book cards by grouping by book ID.
 *
 * @param listings - Array of individual seller listings
 * @returns Array of book cards with marketplace aggregation
 *
 * Example:
 * - Input: 3 listings for "Clean Code" at $20, $25, $30 from different sellers
 * - Output: 1 BookCard with minPrice=$20, maxPrice=$30, totalListings=3
 */
export function listingsToBookCards(listings: Listing[]): BookCard[] {
	// Group listings by book ID
	const bookMap = new Map<
		number,
		{
			book: Listing['book']
			listings: Listing[]
		}
	>()

	for (const listing of listings) {
		const bookId = listing.book.id
		const existing = bookMap.get(bookId)

		if (existing) {
			existing.listings.push(listing)
		} else {
			bookMap.set(bookId, {
				book: listing.book,
				listings: [listing],
			})
		}
	}

	// Convert to BookCard array
	const bookCards: BookCard[] = []

	for (const [bookId, { book, listings: bookListings }] of bookMap) {
		// Compute price range from all listings
		const prices = bookListings.map((l) => l.finalPrice || l.price)
		const minPrice = Math.min(...prices)
		const maxPrice = Math.max(...prices)

		// Use currency from first listing (assume same currency per book)
		const currency = 'USD' // TODO: Get from listing when backend supports it

		// Aggregate ratings if available
		const ratings = bookListings
			.filter((l) => l.seller?.rating != null)
			.map((l) => l.seller.rating)
		const averageRating =
			ratings.length > 0 ? ratings.reduce((a, b) => a + b, 0) / ratings.length : null

		bookCards.push({
			id: bookId,
			title: book.title,
			isbn: book.isbn || '',
			authors: book.authors || [],
			categories: [], // Not available in compact, could be fetched separately
			coverUrl: book.coverImage || null,
			minPrice,
			maxPrice,
			currency,
			totalListings: bookListings.length,
			averageRating,
			totalReviews: null, // Would need separate API call
		})
	}

	return bookCards
}
