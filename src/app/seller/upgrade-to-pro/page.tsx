'use client'

import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Loading from '@/components/ui/loading'
import NotFoundPage from '@/app/not-found'
import routes from '@/configs/routes'
import ProSellerApplicationForm from './components/ProSellerApplicationForm'
import ProApplicationStatus from './components/ProApplicationStatus'
import { useGetProApplicationStatus } from '@/hooks/use-seller'
import { ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function UpgradeToProPage() {
	const { user } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()
	const [showForm, setShowForm] = useState(false)

	const { data: statusData, isLoading: isLoadingStatus } =
		useGetProApplicationStatus()

	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	if (!hasHydrated || isLoadingStatus) return <Loading />

	// Only allow regular SELLER to upgrade (not buyers, not already PRO)
	if (
		!user ||
		!isLoggedIn ||
		user.accountType === 'BUYER' ||
		user.accountType === 'PRO_SELLER'
	) {
		return <NotFoundPage />
	}

	const application = statusData?.result
	const hasExistingApplication = application !== null && application !== undefined

	// Determine what to show
	const shouldShowForm =
		showForm || // User clicked "reapply"
		!hasExistingApplication || // No application exists
		(application?.status === 'rejected' &&
			application?.canReapplyAfter &&
			new Date(application.canReapplyAfter) <= new Date()) // Can reapply

	return (
		<div className='min-h-screen bg-gradient-to-br from-orange-500 to-orange-600 py-8 px-4 sm:px-6 lg:px-8'>
			<div className='max-w-3xl mx-auto'>
				{/* Back Button */}
				<Link
					href={routes.seller.dashboard}
					className='inline-flex items-center gap-2 text-white/90 hover:text-white transition-colors mb-6'
				>
					<ArrowLeft className='w-4 h-4' />
					<span className='text-sm font-medium'>Back to Dashboard</span>
				</Link>

				{/* Header */}
				<div className='text-center mb-8'>
					<div className='inline-block mb-3'>
						<span className='text-5xl'>⭐</span>
					</div>
					<h1 className='text-3xl sm:text-4xl font-bold text-white mb-3'>
						{hasExistingApplication && !showForm
							? 'PRO Application Status'
							: 'Upgrade to PRO Seller'}
					</h1>
					<p className='text-white/90 text-base sm:text-lg max-w-2xl mx-auto'>
						{hasExistingApplication && !showForm
							? 'Track the status of your PRO seller application'
							: 'Unlock advanced features: bulk uploads, promotions, priority support, and enhanced analytics'}
					</p>
				</div>

				{/* Main Content Card */}
				<div className='bg-white rounded-lg shadow-2xl p-6 sm:p-8'>
					{hasExistingApplication && !showForm ? (
						<ProApplicationStatus
							status={application.status}
							businessName={application.businessName}
							submittedAt={application.submittedAt}
							reviewStartedAt={application.reviewStartedAt}
							reviewedAt={application.reviewedAt}
							reason={application.reason}
							canReapplyAfter={application.canReapplyAfter}
							onReapply={() => setShowForm(true)}
						/>
					) : (
						<ProSellerApplicationForm />
					)}
				</div>

				{/* Benefits Section - only show when form is visible */}
				{shouldShowForm && (
					<div className='mt-8 bg-white/10 backdrop-blur-sm rounded-lg p-6 text-white'>
						<h3 className='text-lg font-semibold mb-4'>PRO Seller Benefits:</h3>
						<div className='grid sm:grid-cols-2 gap-3 text-sm'>
							<div className='flex items-start gap-2'>
								<span className='text-orange-200'>✓</span>
								<span>PRO badge on all your listings</span>
							</div>
							<div className='flex items-start gap-2'>
								<span className='text-orange-200'>✓</span>
								<span>Bulk CSV upload (100+ books at once)</span>
							</div>
							<div className='flex items-start gap-2'>
								<span className='text-orange-200'>✓</span>
								<span>Create time-limited promotions</span>
							</div>
							<div className='flex items-start gap-2'>
								<span className='text-orange-200'>✓</span>
								<span>Advanced analytics dashboard</span>
							</div>
							<div className='flex items-start gap-2'>
								<span className='text-orange-200'>✓</span>
								<span>Priority customer support</span>
							</div>
							<div className='flex items-start gap-2'>
								<span className='text-orange-200'>✓</span>
								<span>Featured in search results</span>
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	)
}
