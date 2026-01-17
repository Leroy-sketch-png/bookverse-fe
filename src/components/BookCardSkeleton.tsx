'use client'

import { Skeleton } from '@/components/ui/skeleton'
import { designTokens } from '@/lib/design-tokens'

/**
 * BookCardSkeleton — Loading placeholder for book cards
 * 
 * Matches the visual weight of ListingCard for seamless loading states.
 * Uses the literary design system colors for polish.
 */
const BookCardSkeleton = () => {
	return (
		<div 
			className="rounded overflow-hidden"
			style={{ backgroundColor: designTokens.colors.ivory }}
		>
			{/* Cover placeholder */}
			<Skeleton 
				className="aspect-[2/3] w-full" 
				style={{ backgroundColor: designTokens.colors.parchment }}
			/>
			
			{/* Content placeholder */}
			<div className="p-4 space-y-2">
				<Skeleton 
					className="h-4 w-3/4" 
					style={{ backgroundColor: designTokens.colors.parchment }}
				/>
				<Skeleton 
					className="h-3 w-1/2" 
					style={{ backgroundColor: designTokens.colors.parchment }}
				/>
				<div className="flex justify-between pt-2">
					<Skeleton 
						className="h-5 w-16" 
						style={{ backgroundColor: designTokens.colors.parchment }}
					/>
					<Skeleton 
						className="h-5 w-20" 
						style={{ backgroundColor: designTokens.colors.parchment }}
					/>
				</div>
			</div>
		</div>
	)
}

/**
 * BookCarouselSkeleton — Responsive grid of skeleton cards for carousels
 * 
 * Matches ListingCard breakpoints for seamless loading states:
 * - Mobile: 1 card
 * - 480px: 2 cards
 * - 768px: 3 cards  
 * - 1024px: 4-5 cards
 */
export const BookCarouselSkeleton = ({ count = 5 }: { count?: number }) => {
	return (
		<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
			{Array.from({ length: count }).map((_, i) => (
				<BookCardSkeleton key={i} />
			))}
		</div>
	)
}

export default BookCardSkeleton
