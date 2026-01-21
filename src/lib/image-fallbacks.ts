/**
 * Centralized image fallback handling for Bookverse
 * Use these constants and utilities for consistent image fallbacks across the app
 * 
 * DESIGN PHILOSOPHY: All placeholders are branded SVGs that match the literary theme.
 * No more ugly broken image icons or generic grays.
 */

// Branded fallback images - these are local SVG assets matching the Bookverse design system
export const DEFAULT_BOOK_COVER = '/images/book-placeholder.svg'
export const DEFAULT_AVATAR = '/images/avatar-placeholder.svg'
export const DEFAULT_SELLER_COVER = '/images/seller-cover-placeholder.svg'

/**
 * Generate a UI Avatar URL with the user's name
 * Falls back to branded avatar placeholder if name is not provided
 * @param name - User's name to generate initials from
 * @param size - Avatar size in pixels (default 128)
 */
export const getAvatarFallback = (name?: string | null, size = 128): string => {
	if (!name?.trim()) return DEFAULT_AVATAR
	// Use UI Avatars for personalized initials, with burgundy brand color
	return `https://ui-avatars.com/api/?background=722F37&color=fff&size=${size}&name=${encodeURIComponent(name.trim())}`
}

/**
 * Get the branded book cover placeholder
 * No more ugly text-on-gray placeholders
 */
export const getBookCoverFallback = (_title?: string | null): string => {
	// Always use the branded placeholder - it's beautiful and on-theme
	return DEFAULT_BOOK_COVER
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
