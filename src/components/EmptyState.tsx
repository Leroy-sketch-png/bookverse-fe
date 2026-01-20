'use client'

import { cn } from '@/lib/utils'
import { LucideIcon, BookOpen, ShoppingCart, Heart, Search, Package } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

interface EmptyStateProps {
	icon?: LucideIcon
	title: string
	description?: string
	action?: {
		label: string
		href?: string
		onClick?: () => void
	}
	className?: string
}

/**
 * Reusable empty state component for lists and grids.
 * Use when there's no data to display.
 */
const EmptyState: React.FC<EmptyStateProps> = ({
	icon: Icon = BookOpen,
	title,
	description,
	action,
	className,
}) => {
	return (
		<div
			className={cn(
				'flex flex-col items-center justify-center py-16 px-4 text-center',
				className
			)}
		>
			<div className='w-16 h-16 rounded-full bg-parchment flex items-center justify-center mb-4'>
				<Icon className='w-8 h-8 text-stone' />
			</div>
			
			<h3 className='text-lg font-semibold text-charcoal mb-2'>
				{title}
			</h3>
			
			{description && (
				<p className='text-sm text-stone max-w-sm mb-6'>
					{description}
				</p>
			)}
			
			{action && (
				action.href ? (
					<Link
						href={action.href}
						className='inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-burgundy text-white font-medium hover:opacity-90 transition'
					>
						{action.label}
					</Link>
				) : (
					<button
						type='button'
						onClick={action.onClick}
						className='inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-burgundy text-white font-medium hover:opacity-90 transition'
					>
						{action.label}
					</button>
				)
			)}
		</div>
	)
}

// Pre-configured empty states for common scenarios
export const EmptyCart: React.FC<{ className?: string }> = ({ className }) => (
	<EmptyState
		icon={ShoppingCart}
		title="Your cart is empty"
		description="Looks like you haven't added anything to your cart yet. Start browsing to find your next great read!"
		action={{ label: 'Browse Books', href: '/home/dashboard' }}
		className={className}
	/>
)

export const EmptyWishlist: React.FC<{ className?: string }> = ({ className }) => (
	<EmptyState
		icon={Heart}
		title="Your wishlist is empty"
		description="Save books you're interested in to your wishlist and we'll keep them here for you."
		action={{ label: 'Discover Books', href: '/home/dashboard' }}
		className={className}
	/>
)

export const EmptySearch: React.FC<{ query?: string; className?: string }> = ({ query, className }) => (
	<EmptyState
		icon={Search}
		title={query ? `No results for "${query}"` : 'No results found'}
		description="Try adjusting your search terms or browse our categories to find what you're looking for."
		action={{ label: 'Clear Search', href: '/home/dashboard/search' }}
		className={className}
	/>
)

export const EmptyOrders: React.FC<{ className?: string }> = ({ className }) => (
	<EmptyState
		icon={Package}
		title="No orders yet"
		description="When you make a purchase, your orders will appear here."
		action={{ label: 'Start Shopping', href: '/home/dashboard' }}
		className={className}
	/>
)

export const EmptyListings: React.FC<{ className?: string }> = ({ className }) => (
	<EmptyState
		icon={BookOpen}
		title="No books found"
		description="There are no books matching your criteria. Try adjusting your filters."
		className={className}
	/>
)

export default EmptyState
