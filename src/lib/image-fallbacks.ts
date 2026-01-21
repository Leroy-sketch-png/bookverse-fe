/**
 * Centralized image fallback handling for Bookverse
 * Use these constants and utilities for consistent image fallbacks across the app
 */

// Default fallback images
export const DEFAULT_BOOK_COVER = 'https://covers.openlibrary.org/b/isbn/9780747532699-L.jpg'
export const DEFAULT_AVATAR = 'https://ui-avatars.com/api/?background=6366f1&color=fff&name=U'

/**
 * Generate a UI Avatar URL with the user's name
 * @param name - User's name to generate initials from
 * @param size - Avatar size in pixels (default 128)
 */
export const getAvatarFallback = (name?: string | null, size = 128): string => {
	const initials = name?.trim() || 'User'
	return `https://ui-avatars.com/api/?background=6366f1&color=fff&size=${size}&name=${encodeURIComponent(initials)}`
}

/**
 * Generate a placeholder book cover with title
 * Falls back to a generic cover if no title is provided
 */
export const getBookCoverFallback = (title?: string | null): string => {
	if (!title) return DEFAULT_BOOK_COVER
	// Use a placeholder service that generates book-like covers
	return `https://placehold.co/300x450/f1f5f9/475569?text=${encodeURIComponent(title.slice(0, 20))}`
}

/**
 * Get the best available cover image for a listing
 * Priority: Book meta cover (authoritative) > Seller photos > Placeholder
 * 
 * Rationale: Meta covers from Open Library/Google are polished and consistent.
 * Seller photos vary wildly in quality and can hurt browse experience.
 * Individual components (like ListingCard) can implement hover-to-reveal
 * to show seller photos on demand.
 */
export const getListingCover = (
	photos?: string[] | null,
	bookCoverImage?: string | null,
	bookTitle?: string | null
): string => {
	// Prioritize authoritative book cover (Open Library, Google Books)
	if (bookCoverImage) {
		return bookCoverImage
	}
	// Fallback to seller photos if no meta cover
	if (photos && photos.length > 0 && photos[0]) {
		return photos[0]
	}
	return getBookCoverFallback(bookTitle)
}

/**
 * Handle image load error by swapping to fallback
 * Use with onError prop on Next.js Image or img elements
 */
export const handleImageError = (
	event: React.SyntheticEvent<HTMLImageElement>,
	fallbackUrl: string = DEFAULT_BOOK_COVER
): void => {
	const target = event.currentTarget
	if (target.src !== fallbackUrl) {
		target.src = fallbackUrl
	}
}
