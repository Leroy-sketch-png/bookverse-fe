'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import AnalyticsTab from './tabs/AnalyticsTab'
// import MessagesTab from './tabs/MessagesTab' // Hidden until messaging feature is implemented
import OrdersTab from './tabs/OrdersTab'
import ProductsTab from './tabs/ProductsTab'
import PayoutsTab from './tabs/PayoutsTab'
import SettingsTab from './tabs/SettingsTab'

export default function SellerAnalyticsClient() {
	const searchParams = useSearchParams()
	const router = useRouter()
	const tab = searchParams.get('tab')

	const validTabs = ['analytics', 'orders', 'products', 'payouts', 'settings'] // 'messages' hidden until implemented
	const isValid = validTabs.includes(tab ?? '')

	useEffect(() => {
		if (!isValid) {
			const params = new URLSearchParams(searchParams)
			params.set('tab', 'analytics')
			router.replace(`?${params.toString()}`)
		}
	}, [tab, isValid, router, searchParams])

	const activeTab = isValid ? tab! : 'analytics'

	return (
		<div className='sticky top-0'>
			{activeTab === 'analytics' && <AnalyticsTab />}
			{activeTab === 'orders' && <OrdersTab />}
			{activeTab === 'products' && <ProductsTab />}
			{activeTab === 'payouts' && <PayoutsTab />}
			{/* {activeTab === 'messages' && <MessagesTab />} */}
			{activeTab === 'settings' && <SettingsTab />}
		</div>
	)
}
