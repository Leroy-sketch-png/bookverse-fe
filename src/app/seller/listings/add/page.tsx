'use client'

import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Loading from '@/components/ui/loading'
import NotFoundPage from '@/app/not-found'
import routes from '@/configs/routes'
import AddBookListingForm from './components/AddBookListingForm'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function AddBookListingPage() {
	const { user } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()

	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	if (!hasHydrated) return <Loading />

	// Only sellers can add listings
	if (!user || !isLoggedIn || (user.accountType !== 'CASUAL_SELLER' && user.accountType !== 'PRO_SELLER')) {
		return <NotFoundPage />
	}

	return (
		<div className='container max-w-4xl mx-auto py-8 px-4'>
			<Link
				href={routes.seller.listings}
				className='inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors mb-6'
			>
				<ArrowLeft className='w-4 h-4' />
				<span className='text-sm font-medium'>Back to Products</span>
			</Link>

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
