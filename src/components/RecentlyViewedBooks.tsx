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
						<Clock className='w-5 h-5 text-slate-500' />
						<h2 className={compact ? 'font-semibold text-slate-800' : 'text-xl font-bold text-slate-800'}>
							Recently Viewed
						</h2>
					</div>
					{displayBooks.length > 0 && (
						<button
							onClick={clearAll}
							className='text-xs text-slate-500 hover:text-slate-700 transition-colors'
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
							? 'group relative flex items-center gap-3 p-2 rounded-lg hover:bg-slate-100 transition-colors'
							: 'group relative bg-white rounded-xl shadow-sm hover:shadow-md transition-all overflow-hidden'
						}
					>
						{/* Remove button */}
						<button
							onClick={(e) => {
								e.preventDefault()
								removeBook(book.listingId)
							}}
							className='absolute top-1 right-1 z-10 p-1 rounded-full bg-white/80 text-slate-400 opacity-0 group-hover:opacity-100 hover:bg-white hover:text-slate-600 transition-all'
							title='Remove from recently viewed'
						>
							<X className='w-3 h-3' />
						</button>

						<Link href={`/books/${book.listingId}`} className={compact ? 'flex items-center gap-3 flex-1' : 'block'}>
							{compact ? (
								<>
									{/* Compact layout */}
									<div className='w-12 h-16 flex-shrink-0 bg-slate-100 rounded overflow-hidden'>
										{book.imageUrl ? (
											<Image
												src={book.imageUrl}
												alt={book.title}
												width={48}
												height={64}
												className='w-full h-full object-cover'
											/>
										) : (
											<div className='w-full h-full flex items-center justify-center text-slate-400 text-xs'>
												No img
											</div>
										)}
									</div>
									<div className='flex-1 min-w-0'>
										<p className='text-sm font-medium text-slate-800 truncate'>
											{book.title}
										</p>
										<p className='text-xs text-slate-500 truncate'>{book.author}</p>
										<p className='text-sm font-semibold text-indigo-600 mt-0.5'>
											{formatCurrency(book.price)}
										</p>
									</div>
								</>
							) : (
								<>
									{/* Grid layout */}
									<div className='aspect-[3/4] bg-slate-100'>
										{book.imageUrl ? (
											<Image
												src={book.imageUrl}
												alt={book.title}
												width={150}
												height={200}
												className='w-full h-full object-cover'
											/>
										) : (
											<div className='w-full h-full flex items-center justify-center text-slate-400 text-sm'>
												No image
											</div>
										)}
									</div>
									<div className='p-3'>
										<p className='text-sm font-medium text-slate-800 line-clamp-1'>
											{book.title}
										</p>
										<p className='text-xs text-slate-500 line-clamp-1 mt-0.5'>
											{book.author}
										</p>
										<p className='text-sm font-semibold text-indigo-600 mt-1'>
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
