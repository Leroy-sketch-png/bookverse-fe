'use client'

import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect, use } from 'react'
import { useGetMe } from '@/hooks/use-get-me'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import EditBookListingForm from './components/EditBookListingForm'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { toast } from 'react-toastify'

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
	const isSeller = user?.accountType === 'CASUAL_SELLER' || user?.accountType === 'PRO_SELLER'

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
			<Link
				href={routes.seller.listings}
				className='inline-flex items-center gap-2 text-walnut hover:text-charcoal transition-colors mb-6'
			>
				<ArrowLeft className='w-4 h-4' />
				<span className='text-sm font-medium'>Back to Products</span>
			</Link>

			<div className='mb-8'>
				<h1 className='text-3xl font-bold'>Edit Book Listing</h1>
				<p className='text-muted-foreground mt-2'>
					Update your book listing information
				</p>
			</div>
			<EditBookListingForm listingId={id} />
		</div>
	)
}
