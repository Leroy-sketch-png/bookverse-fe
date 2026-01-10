'use client'

import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Loading from '@/components/ui/loading'
import NotFoundPage from '@/app/not-found'
import routes from '@/configs/routes'
import ProSellerUpgradeCard from './components/ProSellerUpgradeCard'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function UpgradeToProPage() {
	const { user } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()

	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	if (!hasHydrated) return <Loading />

	// Only allow regular SELLER to upgrade (not buyers, not already PRO)
	if (
		!user ||
		!isLoggedIn ||
		user.accountType === 'BUYER' ||
		user.accountType === 'PRO_SELLER'
	) {
		return <NotFoundPage />
	}

	return (
		<div className='min-h-screen bg-gradient-to-br from-orange-500 to-orange-600 py-8 px-4 sm:px-6 lg:px-8'>
			<div className='max-w-xl mx-auto'>
				{/* Back Button */}
				<Link
					href={routes.seller.dashboard}
					className='inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors mb-6'
				>
					<ArrowLeft className='w-4 h-4' />
					<span className='text-sm font-medium'>Back to Dashboard</span>
				</Link>

				{/* Header */}
				<div className='text-center mb-8'>
					<div className='inline-block mb-3'>
						<span className='text-5xl'>⭐</span>
					</div>
					<h1 className='text-3xl sm:text-4xl font-bold text-white mb-3'>
						Upgrade to PRO Seller
					</h1>
					<p className='text-white/90 text-base sm:text-lg max-w-2xl mx-auto'>
						Unlock advanced features, reduced commission, and grow your book business
					</p>
				</div>

				{/* Main Content Card */}
				<div className='bg-white rounded-lg shadow-2xl p-6 sm:p-8'>
					<ProSellerUpgradeCard />
				</div>

				{/* Testimonial/Social Proof */}
				<div className='mt-8 text-center'>
					<p className='text-white/80 text-sm italic'>
						&quot;Going PRO doubled my sales in the first month. The analytics alone are worth it!&quot;
					</p>
					<p className='text-white/60 text-xs mt-2'>— Minh T., PRO Seller since 2025</p>
				</div>
			</div>
		</div>
	)
}
