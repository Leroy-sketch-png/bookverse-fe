'use client'

import { useEffect } from 'react'
import { BookX, Home, RotateCcw } from 'lucide-react'
import Link from 'next/link'

export default function BooksError({
	error,
	reset,
}: {
	error: Error & { digest?: string }
	reset: () => void
}) {
	useEffect(() => {
		console.error('Books route error:', error)
	}, [error])

	return (
		<div className='min-h-[60vh] flex items-center justify-center'>
			<div className='text-center px-4 max-w-lg'>
				<div className='inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-6'>
					<BookX className='w-8 h-8 text-red-600' />
				</div>

				<h1 className='text-2xl font-bold text-gray-900 mb-2'>
					Book not found
				</h1>
				<p className='text-gray-600 mb-6'>
					We couldn&apos;t load the book details. It may have been removed or there&apos;s a temporary issue.
				</p>

				<div className='flex flex-col sm:flex-row gap-3 justify-center'>
					<button
						onClick={reset}
						className='inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition'
					>
						<RotateCcw className='w-4 h-4' />
						Try Again
					</button>
					<Link
						href='/home/dashboard/discover'
						className='inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-800 rounded-lg font-medium hover:bg-gray-200 transition'
					>
						<Home className='w-4 h-4' />
						Browse Books
					</Link>
				</div>
			</div>
		</div>
	)
}
