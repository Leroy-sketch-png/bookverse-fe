'use client'

import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useGetMe } from '@/hooks/use-get-me'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import AddBookListingForm from './components/AddBookListingForm'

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

	const isSeller =
		user?.accountType === 'CASUAL_SELLER' || user?.accountType === 'PRO_SELLER'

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
			<div className='mb-6'>
				<h1 className='text-3xl font-bold mb-2'>Add Book Listing</h1>
				<p className='text-muted-foreground'>
					Create a new listing to sell your book
				</p>
			</div>
			<AddBookListingForm />
		</div>
	)
}

