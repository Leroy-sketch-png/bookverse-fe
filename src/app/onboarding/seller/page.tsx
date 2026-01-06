'use client'

import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Loading from '@/components/ui/loading'
import NotFoundPage from '@/app/not-found'
import routes from '@/configs/routes'
import SellerOnboardingForm from './components/SellerOnboardingForm'

export default function SellerOnboardingPage() {
	const { user } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()

	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	if (!hasHydrated) return <Loading />

	// Only allow access if user exists, is logged in, and has SELLER account type
	if (!user || !isLoggedIn || (user.accountType !== 'CASUAL_SELLER' && user.accountType !== 'PRO_SELLER')) {
		return <NotFoundPage />
	}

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
