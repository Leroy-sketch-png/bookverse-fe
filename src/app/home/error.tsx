'use client'

import { useEffect } from 'react'
import { AlertTriangle, Home, RotateCcw } from 'lucide-react'
import Link from 'next/link'

export default function HomeError({
	error,
	reset,
}: {
	error: Error & { digest?: string }
	reset: () => void
}) {
	useEffect(() => {
		console.error('Home route error:', error)
	}, [error])

	return (
		<div className='min-h-[60vh] flex items-center justify-center'>
			<div className='text-center px-4 max-w-lg'>
				<div className='inline-flex items-center justify-center w-16 h-16 bg-amber-100 rounded-full mb-6'>
					<AlertTriangle className='w-8 h-8 text-amber-600' />
				</div>

				<h1 className='text-2xl font-bold text-gray-900 mb-2'>
					Couldn&apos;t load this page
				</h1>
				<p className='text-gray-600 mb-6'>
					We&apos;re having trouble loading your dashboard. Please try again.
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
						href='/'
						className='inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-gray-800 rounded-lg font-medium hover:bg-gray-200 transition'
					>
						<Home className='w-4 h-4' />
						Go Home
					</Link>
				</div>
			</div>
		</div>
	)
}
