'use client'

import { motion } from 'framer-motion'
import { HeartIcon, Search, Sparkles } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import type { User } from '@/lib/@types/user.type'

interface WelcomeSectionProps {
	user: User | null
}

const getGreeting = () => {
	const hour = new Date().getHours()
	if (hour < 12) return 'Good morning'
	if (hour < 18) return 'Good afternoon'
	return 'Good evening'
}

const VISIT_KEY = 'bookverse_has_visited'

const WelcomeSection = ({ user }: WelcomeSectionProps) => {
	const router = useRouter()
	const [isReturningUser, setIsReturningUser] = useState(false)

	useEffect(() => {
		// Check if user has visited before
		const hasVisited = localStorage.getItem(VISIT_KEY)
		if (hasVisited) {
			setIsReturningUser(true)
		}
		// Mark this visit for next time
		localStorage.setItem(VISIT_KEY, 'true')
	}, [])

	// Only show "Welcome back" if logged in AND returning visitor
	const welcomeText = user && isReturningUser ? 'Welcome back,' : 'Welcome,'

	return (
		<motion.div
			initial={{ opacity: 0, y: 16 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ duration: 0.4 }}
			className='
        relative overflow-hidden rounded-2xl
        bg-gradient-to-br from-white via-parchment/40 to-white
        border border-burgundy/10
        px-6 py-5
        shadow-sm
      '
		>
			{/* subtle decorative blur */}
			<div className='pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full bg-burgundy/10 blur-3xl' />

			<div className='relative space-y-4'>
				{/* Greeting */}
				<div className='space-y-1'>
					<div className='flex items-center gap-2'>
						<Sparkles className='h-4 w-4 text-burgundy' />
						<span className='text-xs font-medium text-burgundy uppercase tracking-wide'>
							{getGreeting()}
						</span>
					</div>

					<h2 className='text-2xl font-semibold text-charcoal'>
						{welcomeText}{' '}
						<span className='bg-gradient-to-r from-burgundy to-burgundy-dark bg-clip-text text-transparent'>
						{user?.profile?.displayName || user?.username || 'Reader'}
						</span>
					</h2>
				</div>

				{/* Subtitle */}
				<p className='max-w-lg text-sm text-walnut'>
					Ready to continue your reading or explore something new?
				</p>

				{/* Actions */}
				<div className='flex flex-wrap gap-3 pt-1'>
					<button
						className='
              inline-flex items-center gap-2
              rounded-xl bg-burgundy
              px-5 py-2.5
              text-sm font-medium text-white
              transition
              hover:bg-burgundy-dark
              active:scale-[0.98] cursor-pointer
            '
						onClick={() => router.push('/home/dashboard/search')}
					>
						<Search className='h-4 w-4' />
						Search books
					</button>

					<button
						className='
              inline-flex items-center gap-2
              rounded-xl border border-stone
              bg-white
              px-5 py-2.5
              text-sm font-medium text-walnut
              transition
              hover:bg-parchment
              active:scale-[0.98] cursor-pointer
            '
						onClick={() => router.push('/home/my-account?tab=wishlist')}
					>
						<HeartIcon className='h-4 w-4' />
						My Wishlist
					</button>
				</div>
			</div>
		</motion.div>
	)
}

export default WelcomeSection
