'use client'

import Image, { ImageProps } from 'next/image'
import { useState, useCallback } from 'react'
import { cn } from '@/lib/utils'

/**
 * Branded placeholder paths - these are SVG assets that match the Bookverse design system
 */
export const PLACEHOLDER_BOOK_COVER = '/images/book-placeholder.svg'
export const PLACEHOLDER_AVATAR = '/images/avatar-placeholder.svg'
export const PLACEHOLDER_SELLER_COVER = '/images/seller-cover-placeholder.svg'

type PlaceholderType = 'book' | 'avatar' | 'seller-cover'

const PLACEHOLDER_MAP: Record<PlaceholderType, string> = {
	book: PLACEHOLDER_BOOK_COVER,
	avatar: PLACEHOLDER_AVATAR,
	'seller-cover': PLACEHOLDER_SELLER_COVER,
}

interface BookImageProps extends Omit<ImageProps, 'onError'> {
	/**
	 * Type of placeholder to show on error
	 * @default 'book'
	 */
	placeholderType?: PlaceholderType
	/**
	 * Custom fallback URL (overrides placeholderType)
	 */
	fallbackSrc?: string
	/**
	 * Optional callback when image fails to load
	 */
	onImageError?: () => void
	/**
	 * Whether to show a subtle loading skeleton
	 * @default false
	 */
	showSkeleton?: boolean
}

/**
 * BookImage - Image component with graceful fallback to branded placeholders
 * 
 * Automatically handles image load errors by swapping to a themed placeholder
 * that matches the Bookverse literary design system.
 * 
 * @example
 * // Book cover with automatic fallback
 * <BookImage src={book.coverUrl} alt={book.title} width={200} height={300} />
 * 
 * @example
 * // Avatar with avatar-specific placeholder
 * <BookImage src={user.avatar} alt={user.name} placeholderType="avatar" width={100} height={100} />
 * 
 * @example
 * // Seller cover banner
 * <BookImage src={seller.coverUrl} alt="Cover" placeholderType="seller-cover" fill className="object-cover" />
 */
export function BookImage({
	src,
	alt,
	placeholderType = 'book',
	fallbackSrc,
	onImageError,
	showSkeleton = false,
	className,
	...props
}: BookImageProps) {
	const [hasError, setHasError] = useState(false)
	const [isLoading, setIsLoading] = useState(true)

	const handleError = useCallback(() => {
		setHasError(true)
		setIsLoading(false)
		onImageError?.()
	}, [onImageError])

	const handleLoad = useCallback(() => {
		setIsLoading(false)
	}, [])

	// Determine the final src to use
	const finalSrc = hasError 
		? (fallbackSrc || PLACEHOLDER_MAP[placeholderType])
		: (src || PLACEHOLDER_MAP[placeholderType])

	return (
		<div className={cn('relative', className)}>
			{/* Loading skeleton */}
			{showSkeleton && isLoading && !hasError && (
				<div className='absolute inset-0 bg-linen animate-pulse rounded' />
			)}
			
			<Image
				{...props}
				src={finalSrc}
				alt={alt}
				className={cn(
					'transition-opacity duration-300',
					isLoading && showSkeleton ? 'opacity-0' : 'opacity-100',
					// Reset className positioning for the image itself if parent handles it
					props.fill ? 'object-cover' : ''
				)}
				onError={handleError}
				onLoad={handleLoad}
			/>
		</div>
	)
}

/**
 * AvatarImage - Convenience wrapper for user/seller avatars
 */
export function AvatarImage(props: Omit<BookImageProps, 'placeholderType'>) {
	return <BookImage {...props} placeholderType='avatar' />
}

/**
 * SellerCoverImage - Convenience wrapper for seller profile cover banners
 */
export function SellerCoverImage(props: Omit<BookImageProps, 'placeholderType'>) {
	return <BookImage {...props} placeholderType='seller-cover' />
}

export default BookImage
