'use client'

import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect, use } from 'react'
import Loading from '@/components/ui/loading'
import NotFoundPage from '@/app/not-found'
import routes from '@/configs/routes'
import EditBookListingForm from './components/EditBookListingForm'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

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
	if (!user || !isLoggedIn || (user.accountType !== 'CASUAL_SELLER' && user.accountType !== 'PRO_SELLER')) {
		return <NotFoundPage />
	}

	return (
		<div className='container mx-auto px-4 py-8 max-w-4xl'>
			<Link
				href={routes.seller.listings}
				className='inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors mb-6'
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
