'use client'

import { useSearchParams } from 'next/navigation'
import { useState, Suspense } from 'react'
import { useUserStore, useAuthStore } from '@/store'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { RoleEnum } from '@/lib/enums'
import Loading from '@/components/ui/loading'
import NotFoundPage from '@/app/not-found'
import routes from '@/configs/routes'
import StatsOverview from './components/StatsOverview'
import ProApplicationsTab from './components/ProApplicationsTab'
import PayoutsTab from './components/PayoutsTab'
import UsersTab from './components/UsersTab'
import VouchersTab from './components/VouchersTab'
import { LayoutDashboard, FileCheck, ArrowLeft, Wallet, Users, Ticket } from 'lucide-react'
import Link from 'next/link'
import { usePendingPayoutCount } from '@/hooks/use-admin'

type AdminTab = 'overview' | 'pro-applications' | 'payouts' | 'users' | 'vouchers'

function AdminDashboardContent() {
	const searchParams = useSearchParams()
	const router = useRouter()
	const tabParam = searchParams.get('tab') as AdminTab | null
	const [activeTab, setActiveTab] = useState<AdminTab>(
		tabParam || 'overview',
	)

	const { user } = useUserStore()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	
	// Get pending payout count for badge
	const { data: pendingPayoutData } = usePendingPayoutCount()
	const pendingPayoutCount = pendingPayoutData?.count ?? 0

	// Sync URL when tab changes
	const handleTabChange = (tab: AdminTab) => {
		setActiveTab(tab)
		const url = tab === 'overview' ? '/admin' : `/admin?tab=${tab}`
		router.replace(url, { scroll: false })
	}

	// Sync state when URL changes (e.g., back/forward navigation)
	useEffect(() => {
		const urlTab = tabParam || 'overview'
		if (urlTab !== activeTab) {
			setActiveTab(urlTab)
		}
	}, [tabParam]) // eslint-disable-line react-hooks/exhaustive-deps

	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	if (!hasHydrated) return <Loading />

	// Only allow ADMIN role
	if (!user || !isLoggedIn || !user.roles?.includes(RoleEnum.ADMIN)) {
		return <NotFoundPage />
	}

	const tabs: { id: AdminTab; label: string; icon: typeof LayoutDashboard; badge?: number }[] =
		[
			{ id: 'overview', label: 'Overview', icon: LayoutDashboard },
			{ id: 'pro-applications', label: 'PRO Applications', icon: FileCheck },
			{ id: 'payouts', label: 'Payouts', icon: Wallet, badge: pendingPayoutCount },
			{ id: 'users', label: 'Users', icon: Users },
			{ id: 'vouchers', label: 'Vouchers', icon: Ticket },
		]

	return (
		<div className='min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900'>
			{/* Header */}
			<div className='border-b border-slate-700/50 bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<div className='flex items-center justify-between h-16'>
						{/* Left: Back + Title */}
						<div className='flex items-center gap-4'>
							<Link
								href={routes.dashboard}
								className='text-slate-400 hover:text-white transition-colors'
							>
								<ArrowLeft className='w-5 h-5' />
							</Link>
							<div>
								<h1 className='text-xl font-bold text-white'>
									Admin Dashboard
								</h1>
								<p className='text-xs text-slate-400'>Platform Management</p>
							</div>
						</div>

						{/* Right: User badge */}
						<div className='flex items-center gap-2 px-3 py-1.5 bg-red-500/10 border border-red-500/20 rounded-full'>
							<span className='w-2 h-2 bg-red-500 rounded-full animate-pulse' />
							<span className='text-xs font-medium text-red-400'>ADMIN</span>
						</div>
					</div>
				</div>
			</div>

			{/* Tabs */}
			<div className='border-b border-slate-700/50'>
				<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
					<nav className='flex gap-1' aria-label='Tabs'>
						{tabs.map(tab => {
							const Icon = tab.icon
							const isActive = activeTab === tab.id
							return (
								<button
									key={tab.id}
									type='button'
									role='tab'
									aria-selected={isActive}
									onClick={() => handleTabChange(tab.id)}
									className={`
                    relative px-4 py-3 text-sm font-medium transition-colors
                    flex items-center gap-2
                    ${
											isActive
												? 'text-white'
												: 'text-slate-400 hover:text-slate-200'
										}
                  `}
								>
									<Icon className='w-4 h-4' />
									{tab.label}
									{tab.badge && tab.badge > 0 && (
										<span className='ml-1 px-1.5 py-0.5 text-xs font-semibold bg-amber-500 text-slate-900 rounded-full min-w-[20px] text-center'>
											{tab.badge > 99 ? '99+' : tab.badge}
										</span>
									)}
									{isActive && (
										<span className='absolute bottom-0 left-0 right-0 h-0.5 bg-sky-500' />
									)}
								</button>
							)
						})}
					</nav>
				</div>
			</div>

			{/* Content */}
			<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
				{activeTab === 'overview' && <StatsOverview />}
				{activeTab === 'pro-applications' && <ProApplicationsTab />}
				{activeTab === 'payouts' && <PayoutsTab />}
				{activeTab === 'users' && <UsersTab />}
				{activeTab === 'vouchers' && <VouchersTab />}
			</div>
		</div>
	)
}

export default function AdminPage() {
	return (
		<Suspense fallback={<Loading />}>
			<AdminDashboardContent />
		</Suspense>
	)
}
