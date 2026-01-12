'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { ShoppingCart, RefreshCw, AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ErrorProps {
	error: Error & { digest?: string }
	reset: () => void
}

/**
 * P1 Fix: Context-aware error page for checkout flow
 * 
 * Provides checkout-specific messaging and recovery options:
 * - Clear guidance to go back to cart (not home)
 * - Reassurance that cart items are preserved
 * - Specific context about checkout failures
 */
export default function CheckoutError({ error, reset }: ErrorProps) {
	useEffect(() => {
		console.error('Checkout error:', error)
	}, [error])

	return (
		<div className='container max-w-4xl mx-auto py-16 px-4'>
			<div className='flex flex-col items-center justify-center text-center space-y-6'>
				<div className='w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center'>
					<AlertTriangle className='w-8 h-8 text-amber-600' />
				</div>
				
				<div className='space-y-2'>
					<h1 className='text-2xl font-bold text-slate-900'>
						Checkout Interrupted
					</h1>
					<p className='text-slate-600 max-w-md'>
						We encountered an issue during checkout. Don&apos;t worry — your cart items 
						are saved and you can try again.
					</p>
				</div>

				<div className='flex flex-col sm:flex-row gap-3'>
					<Button onClick={reset} variant='default'>
						<RefreshCw className='w-4 h-4 mr-2' />
						Try again
					</Button>
					<Link href='/home/cart'>
						<Button variant='outline'>
							<ShoppingCart className='w-4 h-4 mr-2' />
							Back to Cart
						</Button>
					</Link>
				</div>

				{error.digest && (
					<p className='mt-4 text-xs text-slate-400'>
						Reference: {error.digest}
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
