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
			className="rounded-xl overflow-hidden"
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
 * BookCarouselSkeleton — Grid of skeleton cards for carousels
 */
export const BookCarouselSkeleton = ({ count = 5 }: { count?: number }) => {
	return (
		<div className="flex gap-5 overflow-hidden">
			{Array.from({ length: count }).map((_, i) => (
				<div key={i} className="flex-shrink-0 w-[200px]">
					<BookCardSkeleton />
				</div>
			))}
		</div>
	)
}

export default BookCardSkeleton
