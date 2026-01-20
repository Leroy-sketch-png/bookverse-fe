'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { AlertTriangle, RotateCcw, Shield } from 'lucide-react'
import Link from 'next/link'

export default function ModerationError({
	error,
	reset,
}: {
	error: Error & { digest?: string }
	reset: () => void
}) {
	useEffect(() => {
		console.error('Moderation route error:', error)
	}, [error])

	return (
		<div className='min-h-screen bg-slate-900 flex items-center justify-center p-4'>
			<div className='max-w-md w-full bg-slate-800 border border-slate-700 rounded-xl p-8 text-center'>
				<div className='w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6'>
					<AlertTriangle className='w-8 h-8 text-red-400' />
				</div>
				<h1 className='text-2xl font-bold text-white mb-2'>
					Moderation Error
				</h1>
				<p className='text-slate-400 mb-6'>
					An error occurred in the moderation dashboard. Please try again or return to the overview.
				</p>
				{error.digest && (
					<p className='text-xs text-slate-500 font-mono mb-4'>
						Error ID: {error.digest}
					</p>
				)}
				<div className='flex gap-3 justify-center'>
					<Button
						onClick={reset}
						variant='outline'
						className='border-slate-600 text-white hover:bg-slate-700'
					>
						<RotateCcw className='w-4 h-4 mr-2' />
						Try again
					</Button>
					<Button asChild className='bg-amber-600 hover:bg-amber-700'>
						<Link href='/moderation'>
							<Shield className='w-4 h-4 mr-2' />
							Overview
						</Link>
					</Button>
				</div>
			</div>
		</div>
	)
}
