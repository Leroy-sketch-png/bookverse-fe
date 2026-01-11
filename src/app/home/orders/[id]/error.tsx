'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { AlertTriangle, RefreshCw, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ErrorProps {
	error: Error & { digest?: string }
	reset: () => void
}

export default function OrderDetailError({ error, reset }: ErrorProps) {
	useEffect(() => {
		// Log error to error reporting service
		console.error('Order detail error:', error)
	}, [error])

	return (
		<div className='container max-w-4xl mx-auto py-16 px-4'>
			<div className='flex flex-col items-center justify-center text-center space-y-6'>
				<div className='w-16 h-16 rounded-full bg-red-100 flex items-center justify-center'>
					<AlertTriangle className='w-8 h-8 text-red-600' />
				</div>
				
				<div className='space-y-2'>
					<h1 className='text-2xl font-bold text-slate-900'>
						Something went wrong
					</h1>
					<p className='text-slate-600 max-w-md'>
						We couldn&apos;t load your order details. This might be a temporary issue.
					</p>
				</div>

				<div className='flex flex-col sm:flex-row gap-3'>
					<Button onClick={reset} variant='default'>
						<RefreshCw className='w-4 h-4 mr-2' />
						Try again
					</Button>
					<Link href='/home/my-account'>
						<Button variant='outline'>
							<ArrowLeft className='w-4 h-4 mr-2' />
							Back to My Account
						</Button>
					</Link>
				</div>

				{process.env.NODE_ENV === 'development' && error.message && (
					<pre className='mt-6 p-4 bg-slate-100 rounded-lg text-left text-sm text-red-600 max-w-full overflow-auto'>
						{error.message}
					</pre>
				)}
			</div>
		</div>
	)
}
