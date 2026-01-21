'use client'

import { Button } from '@/components/ui/button'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import { useGetMe } from '@/hooks'
import { useAuthStore } from '@/store'
import confetti from 'canvas-confetti'
import { BookOpen, ShoppingBag, Store, Sparkles } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useRef } from 'react'

/**
 * Journey 3 P1.5: Buyer Welcome Celebration
 * 
 * After completing profile setup, BUYER users are greeted with a 
 * celebration page instead of being dumped unceremoniously on the dashboard.
 * 
 * Features:
 * - Confetti animation on mount
 * - Personalized welcome message
 * - Clear CTAs for next actions
 * - Warm, engaging copy
 */
export default function WelcomePage() {
	const router = useRouter()
	const { isLoggedIn, hasHydrated } = useAuthStore()
	const { data: me, isLoading } = useGetMe(isLoggedIn === true)

	// Redirect if not logged in
	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [isLoggedIn, hasHydrated, router])

	// Fire confetti on mount
	useEffect(() => {
		const duration = 3000
		const end = Date.now() + duration
		// Brand colors: burgundy (#722F37), walnut (#5D4037), amber (#F59E0B), linen (#FAF0E6)
		const brandColors = ['#722F37', '#5D4037', '#F59E0B', '#FAF0E6', '#8B4513']
		let animationFrameId: number | null = null
		let isCancelled = false

		const frame = () => {
			if (isCancelled) return
			
			confetti({
				particleCount: 3,
				angle: 60,
				spread: 55,
				origin: { x: 0 },
				colors: brandColors,
			})
			confetti({
				particleCount: 3,
				angle: 120,
				spread: 55,
				origin: { x: 1 },
				colors: brandColors,
			})

			if (Date.now() < end && !isCancelled) {
				animationFrameId = requestAnimationFrame(frame)
			}
		}

		frame()

		// Big burst at start
		confetti({
			particleCount: 100,
			spread: 70,
			origin: { y: 0.6 },
			colors: brandColors,
		})
		
		// Cleanup on unmount
		return () => {
			isCancelled = true
			if (animationFrameId) {
				cancelAnimationFrame(animationFrameId)
			}
		}
	}, [])

	// Show loading while checking auth
	if (!hasHydrated || isLoading) {
		return <Loading />
	}

	const displayName = me?.result?.profile?.displayName || 'Reader'

	return (
		<div className='min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-gradient-to-b from-background to-muted/30'>
			<div className='max-w-lg w-full text-center space-y-8'>
				{/* Celebration Icon */}
				<div className='flex justify-center'>
					<div className='relative'>
						<div className='w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center animate-pulse'>
							<Sparkles className='w-12 h-12 text-primary' />
						</div>
						<div className='absolute -top-1 -right-1 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center animate-bounce'>
							<span className='text-lg'>🎉</span>
						</div>
					</div>
				</div>

				{/* Welcome Message */}
				<div className='space-y-3'>
					<h1 className='text-3xl md:text-4xl font-bold text-foreground'>
						Welcome to Bookverse, {displayName}!
					</h1>
					<p className='text-muted-foreground text-lg'>
						Your account is all set up. You&apos;re now part of a community of book lovers.
					</p>
				</div>

				{/* What's Next Section */}
				<div className='bg-card rounded-xl p-6 shadow-lg border space-y-4'>
					<h2 className='font-semibold text-lg flex items-center justify-center gap-2'>
						<BookOpen className='w-5 h-5 text-primary' />
						What would you like to do first?
					</h2>

					<div className='grid gap-3'>
						<Link href={routes.dashboard}>
							<Button 
								variant='outline' 
								className='w-full justify-start gap-3 h-14 text-left'
							>
								<ShoppingBag className='w-5 h-5 text-primary' />
								<div>
									<div className='font-medium'>Browse Books</div>
									<div className='text-xs text-muted-foreground'>
										Discover thousands of books from our trusted community
									</div>
								</div>
							</Button>
						</Link>

						<Link href={routes.seller.onboarding}>
							<Button 
								variant='outline' 
								className='w-full justify-start gap-3 h-14 text-left'
							>
								<Store className='w-5 h-5 text-primary' />
								<div>
									<div className='font-medium'>Become a Seller</div>
									<div className='text-xs text-muted-foreground'>
										Start selling your books and earn money
									</div>
								</div>
							</Button>
						</Link>
					</div>
				</div>

				{/* Skip to Dashboard */}
				<Link href={routes.dashboard}>
					<Button className='w-full' size='lg'>
						Go to Dashboard
					</Button>
				</Link>

				<p className='text-sm text-muted-foreground'>
					You can always access these options from your dashboard later.
				</p>
			</div>
		</div>
	)
}
