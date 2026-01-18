'use client'

import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useGetMe } from '@/hooks/use-get-me'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import ProSellerUpgradeCard from './components/ProSellerUpgradeCard'
import { ArrowLeft, Crown } from 'lucide-react'
import Link from 'next/link'
import { toast } from 'react-toastify'

export default function UpgradeToProPage() {
	const { setUser } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()
	
	// Use fresh API data for role check
	const { data: freshUserData, isLoading } = useGetMe(hasHydrated && isLoggedIn === true)
	
	useEffect(() => {
		if (freshUserData) setUser(freshUserData.result)
	}, [freshUserData, setUser])
	
	const user = freshUserData?.result
	const isCasualSeller = user?.accountType === 'CASUAL_SELLER'

	// Redirect unauthenticated users to login
	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	// Redirect buyers to become-seller, PRO sellers to their dashboard
	useEffect(() => {
		if (hasHydrated && isLoggedIn && !isLoading && freshUserData) {
			if (user?.accountType === 'BUYER') {
				toast.info('Become a seller first to upgrade to PRO')
				router.replace(routes.seller.onboarding)
			} else if (user?.accountType === 'PRO_SELLER') {
				toast.info('You are already a PRO seller!')
				router.replace(routes.seller.dashboard)
			}
		}
	}, [hasHydrated, isLoggedIn, isLoading, freshUserData, user, router])

	// Show loading during hydration, fetch, or redirect
	if (!hasHydrated || !isLoggedIn || isLoading || !isCasualSeller) return <Loading />

	return (
		<div className='min-h-screen bg-gradient-to-br from-orange-500 to-orange-600 py-8 px-4 sm:px-6 lg:px-8'>
			<div className='max-w-xl mx-auto'>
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
					<div className='inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 mb-3'>
						<Crown className='w-8 h-8 text-white' />
					</div>
					<h1 className='text-3xl sm:text-4xl font-bold text-white mb-3'>
						Upgrade to PRO Seller
					</h1>
					<p className='text-white/90 text-base sm:text-lg max-w-2xl mx-auto'>
						Unlock advanced features, reduced commission, and grow your book business
					</p>
				</div>

				{/* Main Content Card */}
				<div className='bg-white rounded-lg shadow-2xl p-6 sm:p-8'>
					<ProSellerUpgradeCard />
				</div>

				{/* Value Proposition */}
				<div className='mt-8 text-center'>
					<p className='text-white/80 text-sm'>
						Join hundreds of sellers who have upgraded to PRO
					</p>
				</div>
			</div>
		</div>
	)
}
