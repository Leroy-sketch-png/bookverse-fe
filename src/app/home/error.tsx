'use client'

import { useEffect } from 'react'
import { AlertTriangle, Home, RotateCcw } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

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
					<Button onClick={reset} className='gap-2'>
						<RotateCcw className='w-4 h-4' />
						Try Again
					</Button>
					<Link href='/'>
						<Button variant='outline' className='gap-2 w-full'>
							<Home className='w-4 h-4' />
							Go Home
						</Button>
					</Link>
				</div>

				{error.digest && (
					<p className='mt-6 text-xs text-gray-400' title='This code helps our support team identify the issue'>
						Error Reference: {error.digest}
					</p>
				)}

				{process.env.NODE_ENV === 'development' && error.message && (
					<pre className='mt-4 p-4 bg-slate-100 rounded-lg text-left text-sm text-red-600 max-w-full overflow-auto'>
						{error.message}
					</pre>
				)}
			</div>
		</div>
	)
}
