'use client'

import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useGetMe } from '@/hooks/use-get-me'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import BulkUploadForm from './components/BulkUploadForm'
import { Crown, Sparkles } from 'lucide-react'
import Link from 'next/link'
import ProBadge from '@/components/ProBadge'
import { Button } from '@/components/ui/button'
import { isSeller as checkIsSeller, isProSeller } from '@/lib/enums'

export default function BulkUploadPage() {
	const { setUser } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()
	
	// Use fresh API data for role check
	const { data: freshUserData, isLoading } = useGetMe(hasHydrated && isLoggedIn === true)
	
	useEffect(() => {
		if (freshUserData) setUser(freshUserData.result)
	}, [freshUserData, setUser])
	
	const user = freshUserData?.result

	// FIX: Use helpers to handle backend SELLER vs frontend CASUAL_SELLER mismatch
	const isPro = isProSeller(user?.accountType)
	const isSeller = checkIsSeller(user?.accountType)

	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		} else if (hasHydrated && isLoggedIn && !isLoading && freshUserData && !isSeller) {
			// P6 Fix: Guide non-sellers to become sellers
			router.push(routes.seller.onboarding)
		}
	}, [hasHydrated, isLoggedIn, isLoading, freshUserData, isSeller, router])

	if (!hasHydrated || isLoading || !isSeller) return <Loading />

	// P6 Fix: Show helpful PRO upgrade CTA instead of hostile 404
	if (!isPro) {
		return (
			<div className='min-h-screen bg-muted/30 py-16 px-4'>
				<div className='max-w-2xl mx-auto text-center'>
					<div className='w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mx-auto mb-6'>
						<Crown className='w-8 h-8 text-amber-600' />
					</div>
					<h1 className='text-3xl font-bold text-charcoal mb-4'>PRO Feature</h1>
					<p className='text-walnut mb-8 max-w-md mx-auto'>
						Bulk Upload is exclusively available for PRO sellers. Upload up to 100 books at once with CSV import.
					</p>
					<div className='flex flex-col sm:flex-row gap-3 justify-center'>
						<Link href={routes.seller.upgradeToPro}>
							<Button size='lg' className='gap-2'>
								<Sparkles className='w-4 h-4' />
								Upgrade to PRO
							</Button>
						</Link>
						<Link href={routes.seller.listings}>
							<Button variant='outline' size='lg'>
								Back to Products
							</Button>
						</Link>
					</div>
				</div>
			</div>
		)
	}

	return (
		<div className='min-h-screen bg-muted/30 py-8 px-4 sm:px-6 lg:px-8'>
			<div className='max-w-7xl mx-auto'>
				{/* Header - NO BACK LINK, SellerToolsHeader handles navigation */}
				<div className='mb-8'>
					<div className='flex items-center gap-3 mb-2'>
						<h1 className='text-3xl font-bold text-charcoal'>
							Bulk Upload Books
						</h1>
						<ProBadge variant='compact' />
					</div>
					<p className='text-walnut'>
						Upload multiple book listings at once using a CSV file (up to 100
						books per upload)
					</p>
				</div>

				{/* Instructions Card */}
				<div className='bg-parchment border border-linen rounded-lg p-6 mb-8'>
					<h3 className='font-semibold text-charcoal mb-3'>
						CSV Format Instructions:
					</h3>
					<div className='text-sm text-walnut space-y-2'>
						<p>Your CSV file must include the following columns (in order):</p>
						<ol className='list-decimal list-inside space-y-1 ml-2'>
							<li>
								<strong>title</strong> - Book title (required)
							</li>
							<li>
								<strong>author</strong> - Author name (required)
							</li>
							<li>
								<strong>isbn</strong> - ISBN number (optional)
							</li>
							<li>
								<strong>publisher</strong> - Publisher name (required)
							</li>
							<li>
								<strong>publishYear</strong> - Year published (required, e.g.
								2023)
							</li>
							<li>
								<strong>category</strong> - One of: fiction, non_fiction,
								science, history, technology, arts, business, self_help,
								children, young_adult
							</li>
							<li>
								<strong>condition</strong> - One of: new, like_new, very_good,
								good, acceptable
							</li>
							<li>
								<strong>price</strong> - Price in VND (required, e.g. 150000)
							</li>
							<li>
								<strong>stock</strong> - Quantity available (required, integer)
							</li>
							<li>
								<strong>description</strong> - Book description (required, min
								20 characters)
							</li>
						</ol>
						<div className='mt-3 pt-3 border-t border-stone'>
							<a
								href='/templates/bulk-upload-template.csv'
								download
								className='text-burgundy hover:text-burgundy/80 font-medium underline'
							>
								Download CSV Template
							</a>
						</div>
					</div>
				</div>

				{/* Upload Form */}
				<BulkUploadForm />
			</div>
		</div>
	)
}

