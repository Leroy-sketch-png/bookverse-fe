'use client'
import { useGetSellerStats } from '@/hooks/use-seller'
import { useUserStore } from '@/store'
import { CreditCard, MapPin, Shield, ShoppingCart, User } from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useState } from 'react'

const tabs = [
	{ name: 'Profile', value: 'profile', icon: User },
	{ name: 'Orders', value: 'orders', icon: ShoppingCart, showBadge: true },
	{ name: 'Addresses', value: 'addresses', icon: MapPin },
	{ name: 'Payment Methods', value: 'payment-methods', icon: CreditCard },
	{ name: 'Security', value: 'security', icon: Shield },
]

const SideBar = () => {
	const router = useRouter()
	const searchParams = useSearchParams()
	const currentTab = searchParams.get('tab') || 'profile'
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
		<aside className='w-75 bg-white border-r'>
			<nav className='flex flex-col space-y-1 px-3 py-2 md:gap-2 gap-1'>
				{tabs.map(t => {
					const Icon = t.icon
					const isActive = activeTab === t.value
					const showNotificationBadge = t.showBadge && pendingOrdersCount > 0

					return (
						<button
							key={t.value}
							onClick={() => handleTabClick(t.value)}
							className={`flex items-center gap-3 px-4 py-3 cursor-pointer rounded-md text-sm font-medium transition-colors duration-150 relative
								${isActive ? 'bg-gray-200 text-black' : 'text-gray-700 hover:bg-gray-100'}`}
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
	)
}

export default SideBar
