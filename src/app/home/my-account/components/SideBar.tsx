'use client'

import { useMyOrders } from '@/hooks/use-orders'
import { Heart, MapPin, Shield, ShoppingCart, User, FileWarning, Settings } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

/**
 * P5 #172: Added Settings tab for buyers (notification preferences, privacy)
 * P5 #181: Renamed "Reports" to "My Reports" for clarity
 * FIX: Removed incorrect useGetSellerStats call - buyers shouldn't call seller API
 */
const tabs = [
	{ name: 'Profile', value: 'profile', icon: User },
	{ name: 'Orders', value: 'orders', icon: ShoppingCart, showBadge: true },
	{ name: 'Wishlist', value: 'wishlist', icon: Heart },
	{ name: 'Addresses', value: 'addresses', icon: MapPin },
	{ name: 'Settings', value: 'settings', icon: Settings },
	{ name: 'My Reports', value: 'reports', icon: FileWarning },
	{ name: 'Security', value: 'security', icon: Shield },
]

interface SideBarProps {
	onTabChange?: () => void // P2 #19: Close mobile sidebar after tab selection
}

const SideBar = ({ onTabChange }: SideBarProps) => {
	const router = useRouter()
	const searchParams = useSearchParams()
	const currentTab = searchParams.get('tab') || 'profile'
	const [activeTab, setActiveTab] = useState(currentTab)

	// Get pending orders count for badge (using buyer's own orders, not seller stats!)
	const { data: ordersData } = useMyOrders({ status: 'PENDING', limit: 1 })
	const pendingOrdersCount = ordersData?.meta?.totalItems || 0

	useEffect(() => {
		setActiveTab(currentTab)
	}, [currentTab])

	const handleTabClick = (value: string) => {
		setActiveTab(value)
		router.push(`?tab=${value}`, { scroll: false })
		onTabChange?.() // Close mobile sidebar
	}

	return (
		<nav
			className='flex flex-col space-y-1 md:gap-2 gap-1 px-3 py-2 md:pt-4 pt-10 
		md:border-r border-border'
		>
			{tabs.map(t => {
				const Icon = t.icon
				const isActive = activeTab === t.value
				const showNotificationBadge = t.showBadge && pendingOrdersCount > 0

				return (
					<button
						type='button'
						role='tab'
						aria-selected={isActive}
						key={t.value}
						onClick={() => handleTabClick(t.value)}
						className={`flex items-center gap-3 px-4 py-2 cursor-pointer rounded-md text-sm font-medium transition-colors duration-150 relative
					${isActive ? 'bg-muted text-foreground' : 'text-muted-foreground hover:bg-muted/50 hover:text-foreground'}`}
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
	)
}

export default SideBar
