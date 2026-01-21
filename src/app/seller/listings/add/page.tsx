'use client'

import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useGetMe } from '@/hooks/use-get-me'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import AddBookListingForm from './components/AddBookListingForm'
import { Package } from 'lucide-react'
import { isSeller as checkIsSeller } from '@/lib/enums'

export default function AddBookListingPage() {
	const { setUser } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()
	
	// POKE #18: Use fresh API data for role check, not stale persisted data
	const { data: freshUserData, isLoading } = useGetMe(hasHydrated && isLoggedIn === true)
	
	// Sync fresh data to store
	useEffect(() => {
		if (freshUserData) setUser(freshUserData.result)
	}, [freshUserData, setUser])
	
	const user = freshUserData?.result

	// FIX: Use helper to handle backend SELLER vs frontend CASUAL_SELLER mismatch
	const isSeller = checkIsSeller(user?.accountType)

	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		} else if (hasHydrated && isLoggedIn && !isLoading && freshUserData && !isSeller) {
			// P6 Fix: Guide non-sellers to become sellers instead of 404
			// Only redirect after we have fresh data to avoid false positives
			router.push(routes.seller.onboarding)
		}
	}, [hasHydrated, isLoggedIn, isLoading, freshUserData, isSeller, router])

	// Show loading during hydration, API fetch, or redirect
	if (!hasHydrated || !isLoggedIn || isLoading || !isSeller) return <Loading />

	return (
		<div className='container max-w-4xl mx-auto py-8 px-4'>
			{/* NO IN-PAGE BACK BUTTON - SellerToolsHeader provides navigation */}
			<div className='mb-8'>
				<div className='flex items-center gap-3 mb-3'>
					<div className='w-10 h-10 rounded-full bg-burgundy/10 flex items-center justify-center'>
						<Package className='w-5 h-5 text-burgundy' />
					</div>
					<h1 className='text-3xl font-bold text-charcoal'>Add Book Listing</h1>
				</div>
				<p className='text-walnut ml-13'>
					Create a new listing to sell your book
				</p>
			</div>
			<AddBookListingForm />
		</div>
	)
}

