'use client'

import Image from 'next/image'
import { cn } from '@/lib/utils'

/**
 * Decorative corner flourish component
 * Use for adding Victorian-style elegance to cards and containers
 */
export function CornerFlourish({
	position,
	className,
	size = 60,
}: {
	position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
	className?: string
	size?: number
}) {
	const rotations = {
		'top-left': '',
		'top-right': 'scale-x-[-1]',
		'bottom-left': 'scale-y-[-1]',
		'bottom-right': 'scale-[-1]',
	}

	const positions = {
		'top-left': 'top-0 left-0',
		'top-right': 'top-0 right-0',
		'bottom-left': 'bottom-0 left-0',
		'bottom-right': 'bottom-0 right-0',
	}

	return (
		<div
			className={cn(
				'absolute pointer-events-none',
				positions[position],
				rotations[position],
				className
			)}
			style={{ width: size, height: size }}
		>
			<Image
				src='/images/decorative/corner-flourish.svg'
				alt=''
				fill
				className='object-contain'
				aria-hidden='true'
			/>
		</div>
	)
}

/**
 * All four corners - convenience wrapper
 */
export function CornerFlourishes({
	size = 60,
	className,
}: {
	size?: number
	className?: string
}) {
	return (
		<>
			<CornerFlourish position='top-left' size={size} className={className} />
			<CornerFlourish position='top-right' size={size} className={className} />
			<CornerFlourish position='bottom-left' size={size} className={className} />
			<CornerFlourish position='bottom-right' size={size} className={className} />
		</>
	)
}

/**
 * Ornate divider for section breaks
 */
export function OrnateDivider({
	className,
	width = 300,
}: {
	className?: string
	width?: number
}) {
	return (
		<div className={cn('flex justify-center', className)}>
			<Image
				src='/images/decorative/divider-ornate.svg'
				alt=''
				width={width}
				height={40}
				className='opacity-60'
				aria-hidden='true'
			/>
		</div>
	)
}

/**
 * Decorative frame border overlay
 * Wrap around content for that premium notebook look
 */
export function DecorativeFrame({
	children,
	className,
	showCorners = true,
	cornerSize = 80,
}: {
	children: React.ReactNode
	className?: string
	showCorners?: boolean
	cornerSize?: number
}) {
	return (
		<div className={cn('relative', className)}>
			{showCorners && <CornerFlourishes size={cornerSize} className='opacity-40' />}
			{children}
		</div>
	)
}

/**
 * Premium empty state component
 * Use for cart, wishlist, orders, search results
 */
export function EmptyState({
	type,
	title,
	description,
	action,
	className,
}: {
	type: 'cart' | 'wishlist' | 'orders' | 'search'
	title?: string
	description?: string
	action?: React.ReactNode
	className?: string
}) {
	const illustrations = {
		cart: '/images/empty-states/empty-cart.svg',
		wishlist: '/images/empty-states/empty-wishlist.svg',
		orders: '/images/empty-states/empty-orders.svg',
		search: '/images/empty-states/no-results.svg',
	}

	const defaultTitles = {
		cart: 'Your cart is empty',
		wishlist: 'No saved treasures yet',
		orders: 'No orders yet',
		search: 'No books found',
	}

	const defaultDescriptions = {
		cart: 'Browse our collection and add some literary treasures to your cart.',
		wishlist: 'Save books you love to revisit them later.',
		orders: 'When you place an order, it will appear here.',
		search: 'Try adjusting your search or browse our curated collections.',
	}

	return (
		<div className={cn('flex flex-col items-center justify-center py-12 px-6', className)}>
			<div className='relative w-[250px] h-[200px] mb-6'>
				<Image
					src={illustrations[type]}
					alt=''
					fill
					className='object-contain'
					aria-hidden='true'
				/>
			</div>
			<h3 className='text-xl font-serif font-semibold text-charcoal mb-2'>
				{title || defaultTitles[type]}
			</h3>
			<p className='text-sm text-stone text-center max-w-sm mb-6'>
				{description || defaultDescriptions[type]}
			</p>
			{action}
		</div>
	)
}

export default {
	CornerFlourish,
	CornerFlourishes,
	OrnateDivider,
	DecorativeFrame,
	EmptyState,
}
