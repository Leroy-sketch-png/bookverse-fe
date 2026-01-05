'use client'
import React, { useEffect, useState } from 'react'
import {
	BarChart3,
	ShoppingBag,
	Package,
	// MessageSquare, // Hidden until messaging feature is implemented
	Settings,
} from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useUserStore } from '@/store'
import { useGetSellerStats } from '@/hooks/use-seller'
import { cn } from '@/lib/utils'

const tabs = [
	{ name: 'Analytics', value: 'analytics', icon: BarChart3 },
	{ name: 'Orders', value: 'orders', icon: ShoppingBag, showBadge: true },
	{ name: 'Products', value: 'products', icon: Package },
	// { name: 'Messages', value: 'messages', icon: MessageSquare }, // Hidden until messaging feature is implemented
	{ name: 'Settings', value: 'settings', icon: Settings },
]

const SideBar = () => {
	const router = useRouter()
	const searchParams = useSearchParams()
	const currentTab = searchParams.get('tab') || 'analytics'
	const [activeTab, setActiveTab] = useState(currentTab)

	const { user } = useUserStore()
	const { data: statsData } = useGetSellerStats(user?.id || 0, '30d')
	const pendingOrdersCount = statsData?.result?.orders?.pending || 0

	useEffect(() => {
		setActiveTab(currentTab)
	}, [currentTab])

	const handleTabClick = (value: string) => {
		setActiveTab(value)
		router.push(`?tab=${value}`, { scroll: false })
	}

	return (
		<>
			{/* Desktop Sidebar */}
			<aside className='hidden md:block sticky self-start top-20 w-64 bg-card border-r border-border h-[calc(100vh-4rem)]'>
				<nav className='flex flex-col space-y-1 px-3 py-2'>
					{tabs.map(t => {
						const Icon = t.icon
						const isActive = activeTab === t.value
						const showNotificationBadge = t.showBadge && pendingOrdersCount > 0

						return (
							<button
								key={t.value}
								onClick={() => handleTabClick(t.value)}
								className={cn(
									'flex items-center gap-3 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-150 relative',
									isActive
										? 'bg-muted text-foreground'
										: 'text-muted-foreground hover:bg-muted/50 hover:text-foreground',
								)}
							>
								<Icon className='w-5 h-5' />
								{t.name}
								{showNotificationBadge && (
									<span className='ml-auto bg-orange-500 text-white text-xs font-bold rounded-full h-5 min-w-5 px-1.5 flex items-center justify-center'>
										{pendingOrdersCount}
									</span>
								)}
							</button>
						)
					})}
				</nav>
			</aside>

			{/* Mobile Bottom Tab Bar */}
			<nav className='md:hidden fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border'>
				<div className='flex items-center justify-around px-2 py-1 safe-area-inset-bottom'>
					{tabs.map(t => {
						const Icon = t.icon
						const isActive = activeTab === t.value
						const showNotificationBadge = t.showBadge && pendingOrdersCount > 0

						return (
							<button
								key={t.value}
								onClick={() => handleTabClick(t.value)}
								className={cn(
									'flex flex-col items-center justify-center gap-0.5 py-2 px-3 rounded-lg transition-colors relative min-w-14',
									isActive
										? 'text-primary'
										: 'text-muted-foreground hover:text-foreground',
								)}
							>
								<div className='relative'>
									<Icon className='w-5 h-5' />
									{showNotificationBadge && (
										<span className='absolute -top-1 -right-1 bg-orange-500 text-white text-xs font-bold rounded-full h-4 min-w-4 px-1 flex items-center justify-center'>
											{pendingOrdersCount > 9 ? '9+' : pendingOrdersCount}
										</span>
									)}
								</div>
								<span className='text-xs font-medium'>{t.name}</span>
							</button>
						)
					})}
				</div>
			</nav>
		</>
	)
}

export default SideBar
