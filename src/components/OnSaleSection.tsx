'use client'

import { useOnSaleListings } from '@/hooks/use-on-sale'
import ListingCard from '@/components/ListingCard'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Percent, ArrowRight } from 'lucide-react'
import Link from 'next/link'
import routes from '@/configs/routes'
import { designTokens } from '@/lib/design-tokens'
import type { Listing } from '@/lib/@types'

/**
 * On Sale Section - Shows listings with active promotions.
 * Only renders if there are actually listings on sale.
 */
export default function OnSaleSection() {
	const { data, isLoading, error } = useOnSaleListings(1, 8)

	// Don't render section if no data or error
	if (error || (!isLoading && (!data?.data || data.data.length === 0))) {
		return null
	}

	return (
		<section>
			<div className='flex items-center justify-between mb-6'>
				<div className='flex items-center gap-3'>
					<div 
						className='w-1 h-6 rounded-full' 
						style={{ backgroundColor: designTokens.colors.burgundy }} 
					/>
					<h2 
						className='text-xl font-semibold' 
						style={{ 
							color: designTokens.colors.text.primary,
							fontFamily: designTokens.typography.fontFamily.serif 
						}}
					>
						On Sale
					</h2>
					<Badge 
						variant="destructive" 
						className="flex items-center gap-1 animate-pulse"
					>
						<Percent className="w-3 h-3" />
						Limited Time
					</Badge>
				</div>
				<Link 
					href={`${routes.search}?onSale=true`}
					className='flex items-center gap-1 text-sm font-medium transition-colors hover:opacity-80'
					style={{ color: designTokens.colors.burgundy }}
				>
					View All <ArrowRight className="w-4 h-4" />
				</Link>
			</div>

			{isLoading ? (
				<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4'>
					{Array.from({ length: 4 }).map((_, i) => (
						<div key={i} className='space-y-3'>
							<Skeleton className='aspect-[3/4] rounded-lg' />
							<Skeleton className='h-4 w-3/4' />
							<Skeleton className='h-4 w-1/2' />
						</div>
					))}
				</div>
			) : (
				<div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4'>
					{data?.data.slice(0, 8).map((listing: Listing) => (
						<ListingCard
							key={listing.id}
							listing={listing}
						/>
					))}
				</div>
			)}
		</section>
	)
}
