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
				<div className='min-h-screen flex items-center justify-center bg-gray-50'>
					<div className='text-center px-4'>
						<div className='text-6xl mb-4'>😵</div>
						<h1 className='text-2xl font-bold text-gray-900 mb-2'>
							Something went wrong
						</h1>
						<p className='text-gray-600 mb-6 max-w-md'>
							We encountered an unexpected error. Our team has been notified.
						</p>
						<div className='flex flex-col sm:flex-row gap-3 justify-center'>
							<button
								onClick={reset}
								className='px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition'
							>
								Try Again
							</button>
							<button
								onClick={() => (window.location.href = '/')}
								className='px-6 py-3 bg-gray-200 text-gray-800 rounded-lg font-medium hover:bg-gray-300 transition'
							>
								Go Home
							</button>
						</div>
						{error.digest && (
							<p className='mt-6 text-xs text-gray-400'>
								Error ID: {error.digest}
							</p>
						)}
					</div>
				</div>
			</body>
		</html>
	)
}
