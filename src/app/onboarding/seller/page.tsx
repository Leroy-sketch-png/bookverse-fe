'use client'

import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useGetMe } from '@/hooks/use-get-me'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import SellerOnboardingForm from './components/SellerOnboardingForm'
import { AuthRequiredModal } from '@/components/modals/AuthRequiredModal'
import { Store } from 'lucide-react'

export default function SellerOnboardingPage() {
	const { setUser } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()
	const [showAuthModal, setShowAuthModal] = useState(false)
	
	// Use fresh API data for role check
	const { data: freshUserData, isLoading } = useGetMe(hasHydrated && isLoggedIn === true)
	
	useEffect(() => {
		if (freshUserData) setUser(freshUserData.result)
	}, [freshUserData, setUser])
	
	const user = freshUserData?.result

	// Show auth modal for unauthenticated users instead of silent redirect
	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			setShowAuthModal(true)
		}
	}, [hasHydrated, isLoggedIn])

	// Already a seller? Redirect to seller dashboard
	useEffect(() => {
		if (hasHydrated && isLoggedIn && !isLoading && freshUserData && 
			(user?.accountType === 'CASUAL_SELLER' || user?.accountType === 'PRO_SELLER')) {
			router.replace(routes.seller.dashboard)
		}
	}, [hasHydrated, isLoggedIn, isLoading, freshUserData, user, router])

	/**
	 * Journey 3 Fix #11: Require profile completion before seller onboarding.
	 * New Google OAuth users might navigate here directly without profile.
	 */
	useEffect(() => {
		if (hasHydrated && isLoggedIn && !isLoading && freshUserData && user && !user.profile?.displayName) {
			router.push(routes.setupProfile)
		}
	}, [hasHydrated, isLoggedIn, isLoading, freshUserData, user, router])

	// Show loading during hydration or API fetch
	if (!hasHydrated || (isLoggedIn && isLoading)) return <Loading />

	// Show auth modal for guests with seller-specific context
	if (!isLoggedIn) {
		return (
			<AuthRequiredModal
				open={showAuthModal}
				onOpenChange={(open) => !open && router.push(routes.dashboard)}
				action='become_seller'
				returnTo='/onboarding/seller'
			/>
		)
	}

	// Already a seller - show loading while redirecting
	if (user?.accountType === 'CASUAL_SELLER' || user?.accountType === 'PRO_SELLER') {
		return <Loading />
	}

	// BUYER accounts can access to become sellers
	return (
		<div className='min-h-screen bg-gradient-to-br from-burgundy via-burgundy/90 to-burgundy/80 flex items-center justify-center p-4 sm:p-6 lg:p-8'>
			<div className='w-full max-w-2xl'>
				<div className='mb-8 text-center'>
					<div className='inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full mb-4'>
						<Store className='w-8 h-8 text-white' />
					</div>
					<h1 className='text-3xl font-bold text-white mb-2'>
						Become a Seller
					</h1>
					<p className='text-white/80'>
						Start selling your books on Bookverse
					</p>
				</div>
				<SellerOnboardingForm />
			</div>
		</div>
	)
}
