'use client'

import { cn } from '@/lib/utils'
import { LucideIcon, BookOpen, ShoppingCart, Heart, Search, Package } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import React from 'react'

type IllustrationType = 'cart' | 'wishlist' | 'orders' | 'search' | 'listings' | 'none'

interface EmptyStateProps {
	icon?: LucideIcon
	/** Premium SVG illustration type - overrides icon */
	illustration?: IllustrationType
	title: string
	description?: string
	action?: {
		label: string
		href?: string
		onClick?: () => void
	}
	className?: string
	/** Show decorative corner flourishes */
	showFlourishes?: boolean
}

const ILLUSTRATIONS: Record<Exclude<IllustrationType, 'none'>, string> = {
	cart: '/images/empty-states/empty-cart.svg',
	wishlist: '/images/empty-states/empty-wishlist.svg',
	orders: '/images/empty-states/empty-orders.svg',
	search: '/images/empty-states/no-results.svg',
	listings: '/images/empty-states/no-results.svg',
}

/**
 * Premium empty state component with literary aesthetics.
 * Features elegant illustrations, decorative flourishes, and on-brand styling.
 */
const EmptyState: React.FC<EmptyStateProps> = ({
	icon: Icon = BookOpen,
	illustration = 'none',
	title,
	description,
	action,
	className,
	showFlourishes = false,
}) => {
	const hasIllustration = illustration !== 'none'

	return (
		<div
			className={cn(
				'relative flex flex-col items-center justify-center py-16 px-6 text-center',
				className
			)}
		>
			{/* Decorative corner flourishes */}
			{showFlourishes && (
				<>
					<div className='absolute top-4 left-4 w-16 h-16 opacity-30'>
						<Image src='/images/decorative/corner-flourish.svg' alt='' fill className='object-contain' />
					</div>
					<div className='absolute top-4 right-4 w-16 h-16 opacity-30 scale-x-[-1]'>
						<Image src='/images/decorative/corner-flourish.svg' alt='' fill className='object-contain' />
					</div>
					<div className='absolute bottom-4 left-4 w-16 h-16 opacity-30 scale-y-[-1]'>
						<Image src='/images/decorative/corner-flourish.svg' alt='' fill className='object-contain' />
					</div>
					<div className='absolute bottom-4 right-4 w-16 h-16 opacity-30 scale-[-1]'>
						<Image src='/images/decorative/corner-flourish.svg' alt='' fill className='object-contain' />
					</div>
				</>
			)}

			{/* Illustration or Icon */}
			{hasIllustration ? (
				<div className='relative w-[220px] h-[180px] mb-6'>
					<Image
						src={ILLUSTRATIONS[illustration]}
						alt=''
						fill
						className='object-contain'
						priority
					/>
				</div>
			) : (
				<div className='w-20 h-20 rounded-full bg-gradient-to-br from-parchment to-linen flex items-center justify-center mb-6 shadow-inner'>
					<Icon className='w-10 h-10 text-walnut opacity-60' />
				</div>
			)}
			
			{/* Title with serif font */}
			<h3 className='text-xl font-serif font-semibold text-charcoal mb-3'>
				{title}
			</h3>
			
			{/* Description */}
			{description && (
				<p className='text-sm text-stone max-w-md mb-8 leading-relaxed'>
					{description}
				</p>
			)}
			
			{/* Decorative divider */}
			{action && (
				<div className='flex items-center gap-3 mb-6 opacity-40'>
					<div className='w-12 h-px bg-gradient-to-r from-transparent to-gold' />
					<div className='w-1.5 h-1.5 rounded-full bg-gold' />
					<div className='w-12 h-px bg-gradient-to-l from-transparent to-gold' />
				</div>
			)}
			
			{/* Action button */}
			{action && (
				action.href ? (
					<Link
						href={action.href}
						className='inline-flex items-center gap-2 px-8 py-3 rounded bg-burgundy text-white font-medium hover:bg-burgundy/90 transition-all shadow-literary hover:shadow-literary-lg'
					>
						{action.label}
					</Link>
				) : (
					<button
						type='button'
						onClick={action.onClick}
						className='inline-flex items-center gap-2 px-8 py-3 rounded bg-burgundy text-white font-medium hover:bg-burgundy/90 transition-all shadow-literary hover:shadow-literary-lg'
					>
						{action.label}
					</button>
				)
			)}
		</div>
	)
}

// Pre-configured premium empty states
export const EmptyCart: React.FC<{ className?: string }> = ({ className }) => (
	<EmptyState
		illustration='cart'
		title="Your cart awaits treasures"
		description="Your reading journey begins with a single book. Browse our curated collection and discover your next literary adventure."
		action={{ label: 'Explore Collection', href: '/home/dashboard' }}
		showFlourishes
		className={className}
	/>
)

export const EmptyWishlist: React.FC<{ className?: string }> = ({ className }) => (
	<EmptyState
		illustration='wishlist'
		title="Curate your literary desires"
		description="Save the books that speak to your soul. Your wishlist is your personal reading sanctuary—fill it with treasures to revisit."
		action={{ label: 'Discover Books', href: '/home/dashboard' }}
		showFlourishes
		className={className}
	/>
)

export const EmptySearch: React.FC<{ query?: string; className?: string }> = ({ query, className }) => (
	<EmptyState
		illustration='search'
		title={query ? `No treasures found for "${query}"` : 'No results found'}
		description="Perhaps the perfect book awaits under a different search. Try refining your query or explore our handpicked collections."
		action={{ label: 'Browse Collections', href: '/home/dashboard' }}
		className={className}
	/>
)

export const EmptyOrders: React.FC<{ className?: string }> = ({ className }) => (
	<EmptyState
		illustration='orders'
		title="Your reading journey begins here"
		description="When you acquire your first literary treasure, your orders will be chronicled here for all time."
		action={{ label: 'Start Your Journey', href: '/home/dashboard' }}
		showFlourishes
		className={className}
	/>
)

export const EmptyListings: React.FC<{ className?: string }> = ({ className }) => (
	<EmptyState
		illustration='listings'
		title="No books in this collection"
		description="This shelf is waiting to be filled. Try adjusting your filters or explore other categories."
		className={className}
	/>
)

export default EmptyState
