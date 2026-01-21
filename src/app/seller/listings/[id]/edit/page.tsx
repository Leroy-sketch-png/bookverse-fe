'use client'

import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect, use } from 'react'
import { useGetMe } from '@/hooks/use-get-me'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import EditBookListingForm from './components/EditBookListingForm'
import { toast } from 'react-toastify'
import { Edit3 } from 'lucide-react'
import { isSeller as checkIsSeller } from '@/lib/enums'

export default function EditListingPage({
	params,
}: {
	params: Promise<{ id: string }>
}) {
	const { id } = use(params)
	const { setUser } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()
	
	// Use fresh API data for role check
	const { data: freshUserData, isLoading } = useGetMe(hasHydrated && isLoggedIn === true)
	
	useEffect(() => {
		if (freshUserData) setUser(freshUserData.result)
	}, [freshUserData, setUser])
	
	const user = freshUserData?.result
	// FIX: Use helper to handle backend SELLER vs frontend CASUAL_SELLER mismatch
	const isSeller = checkIsSeller(user?.accountType)

	// Redirect unauthenticated users to login
	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	// Redirect non-sellers to become-seller onboarding
	useEffect(() => {
		if (hasHydrated && isLoggedIn && !isLoading && freshUserData && !isSeller) {
			toast.info('Become a seller to manage listings')
			router.replace(routes.seller.onboarding)
		}
	}, [hasHydrated, isLoggedIn, isLoading, freshUserData, isSeller, router])

	// Show loading during hydration, fetch, or redirect
	if (!hasHydrated || !isLoggedIn || isLoading || !isSeller) return <Loading />

	return (
		<div className='container mx-auto px-4 py-8 max-w-4xl'>
			{/* NO IN-PAGE BACK BUTTON - SellerToolsHeader provides navigation */}
			<div className='mb-8'>
				<div className='flex items-center gap-3 mb-3'>
					<div className='w-10 h-10 rounded-full bg-burgundy/10 flex items-center justify-center'>
						<Edit3 className='w-5 h-5 text-burgundy' />
					</div>
					<h1 className='text-3xl font-bold text-charcoal'>Edit Book Listing</h1>
				</div>
				<p className='text-walnut ml-13'>
					Update your book listing information
				</p>
			</div>
			<EditBookListingForm listingId={id} />
		</div>
	)
}
