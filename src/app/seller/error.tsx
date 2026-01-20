'use client'

import { useEffect } from 'react'
import { AlertTriangle, Home, RotateCcw, Store } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import routes from '@/configs/routes'

export default function SellerError({
	error,
	reset,
}: {
	error: Error & { digest?: string }
	reset: () => void
}) {
	useEffect(() => {
		console.error('Seller tools error:', error)
	}, [error])

	return (
		<div className='min-h-[60vh] flex items-center justify-center bg-cream'>
			<div className='text-center px-4 max-w-lg'>
				<div className='inline-flex items-center justify-center w-16 h-16 bg-error/10 rounded-full mb-6'>
					<AlertTriangle className='w-8 h-8 text-error' />
				</div>

				<h1 className='text-2xl font-bold text-charcoal mb-2'>
					Something went wrong
				</h1>
				<p className='text-walnut mb-6'>
					We encountered an error loading this seller page. Please try again.
				</p>

				<div className='flex flex-col sm:flex-row gap-3 justify-center'>
					<Button onClick={reset} className='gap-2'>
						<RotateCcw className='w-4 h-4' />
						Try Again
					</Button>
					<Link href={routes.seller.dashboard}>
						<Button variant='outline' className='gap-2 w-full'>
							<Store className='w-4 h-4' />
							Go to Dashboard
						</Button>
					</Link>
					<Link href='/'>
						<Button variant='ghost' className='gap-2 w-full'>
							<Home className='w-4 h-4' />
							Home
						</Button>
					</Link>
				</div>

				{error.digest && (
					<p className='mt-6 text-xs text-stone' title='Error reference for support'>
						Error Reference: {error.digest}
					</p>
				)}
			</div>
		</div>
	)
}
