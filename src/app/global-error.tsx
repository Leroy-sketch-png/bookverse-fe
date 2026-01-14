'use client'

import { useEffect } from 'react'

export default function GlobalError({
	error,
	reset,
}: {
	error: Error & { digest?: string }
	reset: () => void
}) {
	useEffect(() => {
		// Log error to console (in production, would send to error tracking service)
		console.error('Global application error:', error)
	}, [error])

	return (
		<html>
			<body>
				<div className='min-h-screen flex items-center justify-center bg-ivory'>
					<div className='text-center px-4'>
						<div className='text-6xl mb-4'>😵</div>
						<h1 className='text-2xl font-bold text-charcoal mb-2'>
							Something went wrong
						</h1>
						<p className='text-walnut mb-6 max-w-md'>
							We encountered an unexpected error. Our team has been notified.
						</p>
						<div className='flex flex-col sm:flex-row gap-3 justify-center'>
							<button
								onClick={reset}
								className='px-6 py-3 bg-burgundy text-white rounded-lg font-medium hover:opacity-90 transition'
							>
								Try Again
							</button>
							<button
								onClick={() => (window.location.href = '/')}
								className='px-6 py-3 bg-parchment text-charcoal rounded-lg font-medium hover:bg-linen transition'
							>
								Go Home
							</button>
						</div>
						{error.digest && (
							<p className='mt-6 text-xs text-stone'>
								Error ID: {error.digest}
							</p>
						)}
					</div>
				</div>
			</body>
		</html>
	)
}
