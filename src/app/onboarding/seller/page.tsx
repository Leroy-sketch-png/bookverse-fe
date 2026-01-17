'use client'

import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import SellerOnboardingForm from './components/SellerOnboardingForm'
import { AuthRequiredModal } from '@/components/modals/AuthRequiredModal'

export default function SellerOnboardingPage() {
	const { user } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()
	const [showAuthModal, setShowAuthModal] = useState(false)

	// Show auth modal for unauthenticated users instead of silent redirect
	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			setShowAuthModal(true)
		}
	}, [hasHydrated, isLoggedIn])

	// Already a seller? Redirect to seller dashboard
	useEffect(() => {
		if (hasHydrated && user && (user.accountType === 'CASUAL_SELLER' || user.accountType === 'PRO_SELLER')) {
			router.replace(routes.seller.dashboard)
		}
	}, [hasHydrated, user, router])

	/**
	 * Journey 3 Fix #11: Require profile completion before seller onboarding.
	 * New Google OAuth users might navigate here directly without profile.
	 */
	useEffect(() => {
		if (hasHydrated && user && !user.profile?.displayName) {
			router.push(routes.setupProfile)
		}
	}, [hasHydrated, user, router])

	// Show loading during hydration
	if (!hasHydrated) return <Loading />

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
		<div className='min-h-screen bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center p-4 sm:p-6 lg:p-8'>
			<div className='w-full max-w-2xl'>
				<div className='mb-6 text-center'>
					<h1 className='text-3xl font-bold text-primary-foreground mb-2'>
						Become a Seller
					</h1>
					<p className='text-primary-foreground/80'>
						Start selling your books on Bookverse
					</p>
				</div>
				<SellerOnboardingForm />
			</div>
		</div>
	)
}
