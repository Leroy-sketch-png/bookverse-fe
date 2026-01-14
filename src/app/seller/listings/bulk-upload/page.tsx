'use client'

import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import Loading from '@/components/ui/loading'
import NotFoundPage from '@/app/not-found'
import routes from '@/configs/routes'
import BulkUploadForm from './components/BulkUploadForm'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import ProBadge from '@/components/ProBadge'

export default function BulkUploadPage() {
	const { user } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()

	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	if (!hasHydrated) return <Loading />

	// Only PRO sellers can access bulk upload
	if (!user || !isLoggedIn || user.accountType !== 'PRO_SELLER') {
		return <NotFoundPage />
	}

	return (
		<div className='min-h-screen bg-muted/30 py-8 px-4 sm:px-6 lg:px-8'>
			<div className='max-w-7xl mx-auto'>
				{/* Header */}
				<div className='mb-8'>
					<Link
						href={routes.seller.listings}
						className='inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4'
					>
						<ArrowLeft className='w-4 h-4' />
						<span className='text-sm font-medium'>Back to Products</span>
					</Link>

					<div className='flex items-center gap-3 mb-2'>
						<h1 className='text-3xl font-bold text-foreground'>
							Bulk Upload Books
						</h1>
						<ProBadge variant='compact' />
					</div>
					<p className='text-muted-foreground'>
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
								<strong>price</strong> - Price in dollars (required, e.g. 19.99)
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
								className='text-burgundy hover:text-burgundy-dark font-medium underline'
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

