'use client'

import Link from 'next/link'
import { HeartOff, BookOpen } from 'lucide-react'

const WishlistEmptyState = () => {
	return (
		<div className='flex flex-col items-center justify-center rounded-2xl border bg-white py-16 px-6 text-center'>
			<div className='mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-pink-100'>
				<HeartOff className='h-8 w-8 text-pink-600' />
			</div>

			<h2 className='text-xl font-semibold text-slate-800'>
				Your wishlist is empty
			</h2>

			<p className='mt-2 max-w-md text-sm text-slate-500'>
				You haven’t added any books yet. Start exploring and save your favorite
				books to read later.
			</p>

			<Link
				href='/discover'
				className='mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition'
			>
				<BookOpen size={16} />
				Discover books
			</Link>
		</div>
	)
}

export default WishlistEmptyState
