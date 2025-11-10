'use client'

import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect, use } from 'react'
import Loading from '@/components/ui/loading'
import NotFoundPage from '@/app/not-found'
import routes from '@/configs/routes'
import EditBookListingForm from './components/EditBookListingForm'

export default function EditListingPage({
	params,
}: {
	params: Promise<{ id: string }>
}) {
	const { id } = use(params)
	const { user } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()

	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	if (!hasHydrated) return <Loading />

	// Only sellers can edit listings
	if (!user || !isLoggedIn || user.accountType !== 'SELLER') {
		return <NotFoundPage />
	}

	return (
		<div className='container mx-auto px-4 py-8 max-w-4xl'>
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
