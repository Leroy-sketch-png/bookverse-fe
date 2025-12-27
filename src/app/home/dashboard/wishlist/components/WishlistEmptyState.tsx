'use client'

import { HeartOff } from 'lucide-react'
import Link from 'next/link'

const CollectionsEmptyState = () => {
	return (
		<div className='flex flex-col items-center justify-center rounded-2xl border bg-white py-16 px-6 text-center'>
			<div className='mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-pink-100'>
				<HeartOff className='h-8 w-8 text-pink-600' />
			</div>

			<h2 className='text-xl font-semibold text-slate-800'>
				No collections yet
			</h2>

			<p className='mt-2 max-w-md text-sm text-slate-500'>
				You haven’t created any collections in your wishlist yet. Start creating
				your first collection to save your favorite books.
			</p>

			<Link
				href='/collections/create'
				className='mt-6 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition'
			>
				Create Collection
			</Link>
		</div>
	)
}

export default CollectionsEmptyState
