'use client'

import { useEffect, useState } from 'react'
import { useRecentlyViewedStore } from '@/store/recentlyViewedStore'
import { formatCurrency } from '@/lib/utils'
import Image from 'next/image'
import Link from 'next/link'
import { Clock, X } from 'lucide-react'

interface RecentlyViewedBooksProps {
	/** Exclude a specific listing (e.g., the currently viewed one) */
	excludeListingId?: number
	/** Maximum number of books to show */
	maxItems?: number
	/** Show title header */
	showHeader?: boolean
	/** Compact mode for sidebar */
	compact?: boolean
}

export default function RecentlyViewedBooks({
	excludeListingId,
	maxItems = 6,
	showHeader = true,
	compact = false,
}: RecentlyViewedBooksProps) {
	// Hydration safety: wait for client-side store to be ready
	const [isHydrated, setIsHydrated] = useState(false)
	const { books, removeBook, clearAll } = useRecentlyViewedStore()

	useEffect(() => {
		setIsHydrated(true)
	}, [])

	// Filter out current listing and limit
	const displayBooks = books
		.filter((book) => book.listingId !== excludeListingId)
		.slice(0, maxItems)

	// Don't render during SSR or if no books
	if (!isHydrated || displayBooks.length === 0) {
		return null
	}

	return (
		<div className={compact ? 'space-y-3' : 'space-y-4'}>
			{showHeader && (
				<div className='flex items-center justify-between'>
					<div className='flex items-center gap-2'>
						<Clock className='w-5 h-5 text-stone' />
						<h2 className={compact ? 'font-semibold text-charcoal' : 'text-xl font-bold text-charcoal'}>
							Recently Viewed
						</h2>
					</div>
					{displayBooks.length > 0 && (
						<button
							type='button'
							onClick={clearAll}
							className='text-xs text-stone hover:text-walnut transition-colors'
						>
							Clear all
						</button>
					)}
				</div>
			)}

			<div className={compact 
				? 'space-y-2' 
				: 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4'
			}>
				{displayBooks.map((book) => (
					<div
						key={book.listingId}
						className={compact 
							? 'group relative flex items-center gap-3 p-2 rounded-lg hover:bg-parchment transition-literary-colors'
							: 'group relative bg-ivory rounded shadow-literary hover:shadow-literary-lg transition-literary overflow-hidden'
						}
					>
						{/* Remove button */}
						<button
							type='button'
							onClick={(e) => {
								e.preventDefault()
								removeBook(book.listingId)
							}}
							className='absolute top-1 right-1 z-10 p-1 rounded-full bg-ivory/80 text-stone opacity-0 group-hover:opacity-100 hover:bg-ivory hover:text-walnut transition-all'
							title='Remove from recently viewed'
							aria-label='Remove from recently viewed'
						>
							<X className='w-3 h-3' />
						</button>

						<Link href={`/listings/${book.listingId}`} className={compact ? 'flex items-center gap-3 flex-1' : 'block'}>
							{compact ? (
								<>
									{/* Compact layout */}
									<div className='w-12 h-16 flex-shrink-0 bg-parchment rounded overflow-hidden'>
										{book.imageUrl ? (
											<Image
												src={book.imageUrl}
												alt={book.title}
												width={48}
												height={64}
												className='w-full h-full object-cover'
											/>
										) : (
											<div className='w-full h-full flex items-center justify-center text-stone text-xs'>
												No img
											</div>
										)}
									</div>
									<div className='flex-1 min-w-0'>
										<p className='text-sm font-medium text-charcoal truncate'>
											{book.title}
										</p>
										<p className='text-xs text-stone truncate'>{book.author}</p>
										<p className='text-sm font-semibold text-burgundy mt-0.5'>
											{formatCurrency(book.price)}
										</p>
									</div>
								</>
							) : (
								<>
									{/* Grid layout */}
									<div className='aspect-[3/4] bg-parchment'>
										{book.imageUrl ? (
											<Image
												src={book.imageUrl}
												alt={book.title}
												width={150}
												height={200}
												className='w-full h-full object-cover'
											/>
										) : (
											<div className='w-full h-full flex items-center justify-center text-stone text-sm'>
												No image
											</div>
										)}
									</div>
									<div className='p-3'>
										<p className='text-sm font-medium text-charcoal line-clamp-1'>
											{book.title}
										</p>
										<p className='text-xs text-stone line-clamp-1 mt-0.5'>
											{book.author}
										</p>
										<p className='text-sm font-semibold text-burgundy mt-1'>
											{formatCurrency(book.price)}
										</p>
									</div>
								</>
							)}
						</Link>
					</div>
				))}
			</div>
		</div>
	)
}
