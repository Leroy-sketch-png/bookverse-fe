'use client'

import { useEffect, useState, useMemo, useRef } from 'react'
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
import { useGetMe } from '@/hooks/use-get-me'
import { useUserStore, useAuthStore } from '@/store'

export default function SellerRegistrationSuccess() {
	const [showContent, setShowContent] = useState(false)
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const { setUser } = useUserStore()
	const animationFrameRef = useRef<number | null>(null)
	const contentTimeoutRef = useRef<NodeJS.Timeout | null>(null)
	
	// POKE #18 FIX: Refresh user data to update accountType from BUYER → CASUAL_SELLER
	// Without this, clicking "List Your First Book" would redirect back to onboarding
	// because the store still has stale BUYER accountType
	const { data: freshUserData } = useGetMe(hasHydrated && isLoggedIn === true)
	
	// Sync fresh user to store so subsequent pages see correct accountType
	useEffect(() => {
		if (freshUserData) setUser(freshUserData.result)
	}, [freshUserData, setUser])

	useEffect(() => {
		// Trigger confetti celebration
		const duration = 3000
		const end = Date.now() + duration
		let isCancelled = false

		const runConfetti = () => {
			if (isCancelled) return
			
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

			if (Date.now() < end && !isCancelled) {
				animationFrameRef.current = requestAnimationFrame(runConfetti)
			}
		}

		runConfetti()

		// Animate in content
		contentTimeoutRef.current = setTimeout(() => setShowContent(true), 300)
		
		// Cleanup on unmount
		return () => {
			isCancelled = true
			if (animationFrameRef.current) {
				cancelAnimationFrame(animationFrameRef.current)
			}
			if (contentTimeoutRef.current) {
				clearTimeout(contentTimeoutRef.current)
			}
		}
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
		<div className='min-h-screen bg-gradient-to-br from-burgundy via-burgundy/90 to-burgundy/80 flex items-center justify-center p-4'>
			<div 
				className={`max-w-2xl w-full bg-white rounded shadow-literary-lg overflow-hidden transform transition-all duration-700 ${
					showContent ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'
				}`}
			>
				{/* Header */}
				<div className='relative bg-gradient-to-r from-burgundy to-burgundy/90 px-8 py-12 text-center text-white'>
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
						<div className='text-center p-4 bg-parchment rounded'>
							<Package className='w-8 h-8 text-burgundy mx-auto mb-2' />
							<p className='text-sm text-walnut'>Active Listings</p>
							<p className='text-2xl font-bold text-charcoal'>0</p>
						</div>
						<div className='text-center p-4 bg-parchment rounded'>
							<TrendingUp className='w-8 h-8 text-burgundy mx-auto mb-2' />
							<p className='text-sm text-walnut'>Total Sales</p>
							<p className='text-2xl font-bold text-charcoal'>₫0</p>
						</div>
						<div className='text-center p-4 bg-parchment rounded'>
							<BookOpen className='w-8 h-8 text-burgundy mx-auto mb-2' />
							<p className='text-sm text-walnut'>Orders</p>
							<p className='text-2xl font-bold text-charcoal'>0</p>
						</div>
					</div>

					{/* Next Steps */}
					<div className='space-y-4 mb-10'>
						<h2 className='text-lg font-semibold text-charcoal'>Get Started in 3 Easy Steps:</h2>
						
						<div className='flex items-start gap-4 p-4 bg-parchment rounded border-2 border-burgundy/20 hover:border-burgundy/40 transition-colors'>
							<div className='flex-shrink-0 w-8 h-8 bg-burgundy text-white rounded-full flex items-center justify-center font-bold'>
								1
							</div>
							<div>
								<h3 className='font-medium text-charcoal'>List Your First Book</h3>
								<p className='text-sm text-walnut'>Add photos, set your price, and describe the condition.</p>
							</div>
						</div>

						<div className='flex items-start gap-4 p-4 bg-parchment rounded'>
							<div className='flex-shrink-0 w-8 h-8 bg-stone text-white rounded-full flex items-center justify-center font-bold'>
								2
							</div>
							<div>
								<h3 className='font-medium text-walnut'>Get Your First Sale</h3>
								<p className='text-sm text-stone'>Buyers will discover your books through search.</p>
							</div>
						</div>

						<div className='flex items-start gap-4 p-4 bg-parchment rounded'>
							<div className='flex-shrink-0 w-8 h-8 bg-stone text-white rounded-full flex items-center justify-center font-bold'>
								3
							</div>
							<div>
								<h3 className='font-medium text-walnut'>Grow Your Shop</h3>
								<p className='text-sm text-stone'>Track analytics and apply for PRO seller status.</p>
							</div>
						</div>
					</div>

					{/* Actions */}
					<div className='flex flex-col sm:flex-row gap-4'>
						<Link href={routes.seller.addListing} className='flex-1'>
							<Button className='w-full bg-burgundy hover:bg-burgundy/90 text-lg py-6'>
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
