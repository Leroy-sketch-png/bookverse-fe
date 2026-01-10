'use client'

import { useEffect, useState, useMemo } from 'react'
import Link from 'next/link'
import { 
	CheckCircle2, 
	Store, 
	Package, 
	ArrowRight, 
	Sparkles,
	BookOpen,
	TrendingUp
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import routes from '@/configs/routes'
import confetti from 'canvas-confetti'

export default function SellerRegistrationSuccess() {
	const [showContent, setShowContent] = useState(false)

	useEffect(() => {
		// Trigger confetti celebration
		const duration = 3000
		const end = Date.now() + duration

		const runConfetti = () => {
			confetti({
				particleCount: 3,
				angle: 60,
				spread: 55,
				origin: { x: 0, y: 0.7 },
				colors: ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b']
			})
			confetti({
				particleCount: 3,
				angle: 120,
				spread: 55,
				origin: { x: 1, y: 0.7 },
				colors: ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b']
			})

			if (Date.now() < end) {
				requestAnimationFrame(runConfetti)
			}
		}

		runConfetti()

		// Animate in content
		setTimeout(() => setShowContent(true), 300)
	}, [])

	// Generate stable sparkle positions once (not on every render)
	const sparklePositions = useMemo(() => 
		Array.from({ length: 20 }, (_, i) => ({
			left: `${(i * 17 + 5) % 100}%`,
			top: `${(i * 23 + 7) % 100}%`,
			delay: `${(i % 5) * 0.4}s`,
			size: `${14 + (i % 4) * 3}px`,
		})),
	[])

	return (
		<div className='min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center p-4'>
			<div 
				className={`max-w-2xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden transform transition-all duration-700 ${
					showContent ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'
				}`}
			>
				{/* Header */}
				<div className='relative bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-12 text-center text-white'>
					<div className='absolute inset-0 overflow-hidden'>
						{sparklePositions.map((pos, i) => (
							<Sparkles 
								key={i}
								className='absolute text-white/20 animate-pulse'
								style={{
									left: pos.left,
									top: pos.top,
									animationDelay: pos.delay,
									width: pos.size,
									height: pos.size,
								}}
							/>
						))}
					</div>
					
					<div className='relative z-10'>
						<div className='inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full mb-6 animate-bounce'>
							<CheckCircle2 className='w-12 h-12 text-white' />
						</div>
						<h1 className='text-3xl sm:text-4xl font-bold mb-2'>
							Welcome to Bookverse Sellers! 🎉
						</h1>
						<p className='text-white/90 text-lg'>
							Your shop is ready to go. Let&apos;s get you started!
						</p>
					</div>
				</div>

				{/* Content */}
				<div className='px-8 py-10'>
					{/* Quick Stats Preview */}
					<div className='grid grid-cols-3 gap-4 mb-10'>
						<div className='text-center p-4 bg-indigo-50 rounded-xl'>
							<Package className='w-8 h-8 text-indigo-600 mx-auto mb-2' />
							<p className='text-sm text-slate-600'>Active Listings</p>
							<p className='text-2xl font-bold text-slate-800'>0</p>
						</div>
						<div className='text-center p-4 bg-purple-50 rounded-xl'>
							<TrendingUp className='w-8 h-8 text-purple-600 mx-auto mb-2' />
							<p className='text-sm text-slate-600'>Total Sales</p>
							<p className='text-2xl font-bold text-slate-800'>$0</p>
						</div>
						<div className='text-center p-4 bg-pink-50 rounded-xl'>
							<BookOpen className='w-8 h-8 text-pink-600 mx-auto mb-2' />
							<p className='text-sm text-slate-600'>Orders</p>
							<p className='text-2xl font-bold text-slate-800'>0</p>
						</div>
					</div>

					{/* Next Steps */}
					<div className='space-y-4 mb-10'>
						<h2 className='text-lg font-semibold text-slate-800'>Get Started in 3 Easy Steps:</h2>
						
						<div className='flex items-start gap-4 p-4 bg-slate-50 rounded-xl border-2 border-indigo-200 hover:border-indigo-400 transition-colors'>
							<div className='flex-shrink-0 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold'>
								1
							</div>
							<div>
								<h3 className='font-medium text-slate-800'>List Your First Book</h3>
								<p className='text-sm text-slate-600'>Add photos, set your price, and describe the condition.</p>
							</div>
						</div>

						<div className='flex items-start gap-4 p-4 bg-slate-50 rounded-xl'>
							<div className='flex-shrink-0 w-8 h-8 bg-slate-300 text-white rounded-full flex items-center justify-center font-bold'>
								2
							</div>
							<div>
								<h3 className='font-medium text-slate-600'>Get Your First Sale</h3>
								<p className='text-sm text-slate-400'>Buyers will discover your books through search.</p>
							</div>
						</div>

						<div className='flex items-start gap-4 p-4 bg-slate-50 rounded-xl'>
							<div className='flex-shrink-0 w-8 h-8 bg-slate-300 text-white rounded-full flex items-center justify-center font-bold'>
								3
							</div>
							<div>
								<h3 className='font-medium text-slate-600'>Grow Your Shop</h3>
								<p className='text-sm text-slate-400'>Track analytics and apply for PRO seller status.</p>
							</div>
						</div>
					</div>

					{/* Actions */}
					<div className='flex flex-col sm:flex-row gap-4'>
						<Link href={routes.seller.addListing} className='flex-1'>
							<Button className='w-full bg-indigo-600 hover:bg-indigo-700 text-lg py-6'>
								<Package className='w-5 h-5 mr-2' />
								List Your First Book
								<ArrowRight className='w-5 h-5 ml-2' />
							</Button>
						</Link>
						<Link href={routes.seller.dashboard} className='flex-1'>
							<Button variant='outline' className='w-full text-lg py-6'>
								<Store className='w-5 h-5 mr-2' />
								Go to Dashboard
							</Button>
						</Link>
					</div>
				</div>
			</div>
		</div>
	)
}
