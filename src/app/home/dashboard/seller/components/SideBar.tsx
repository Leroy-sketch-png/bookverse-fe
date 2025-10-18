'use client'
import React, { useEffect, useState } from 'react'
import {
	BarChart3,
	ShoppingBag,
	Package,
	MessageSquare,
	Settings,
} from 'lucide-react'
import { useRouter, useSearchParams } from 'next/navigation'

const tabs = [
	{ name: 'Analytics', value: 'analytics', icon: BarChart3 },
	{ name: 'Orders', value: 'orders', icon: ShoppingBag },
	{ name: 'Products', value: 'products', icon: Package },
	{ name: 'Messages', value: 'messages', icon: MessageSquare },
	{ name: 'Settings', value: 'settings', icon: Settings },
]

const SideBar = () => {
	const router = useRouter()
	const searchParams = useSearchParams()
	const currentTab = searchParams.get('tab') || 'analytics'
	const [activeTab, setActiveTab] = useState(currentTab)

	useEffect(() => {
		setActiveTab(currentTab)
	}, [currentTab])

	const handleTabClick = (value: string) => {
		setActiveTab(value)
		router.push(`?tab=${value}`, { scroll: false })
	}

	return (
		<aside className='sticky self-start top-20 w-64 bg-white border-r h-[calc(100vh-4rem)]'>
			<nav className='flex flex-col space-y-1 px-3 py-2'>
				{tabs.map(t => {
					const Icon = t.icon
					const isActive = activeTab === t.value

					return (
						<button
							key={t.value}
							onClick={() => handleTabClick(t.value)}
							className={`flex items-center gap-3 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-150
								${isActive ? 'bg-gray-200 text-black' : 'text-gray-700 hover:bg-gray-100'}`}
						>
							<Icon className='w-5 h-5' />
							{t.name}
						</button>
					)
				})}
			</nav>
		</aside>
	)
}

export default SideBar
