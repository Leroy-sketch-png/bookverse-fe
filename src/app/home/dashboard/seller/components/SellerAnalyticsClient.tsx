'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import AnalyticsTab from './tabs/AnalyticsTab'
import OrdersTab from './tabs/OrdersTab'
import ProductsTab from './tabs/ProductsTab'
import PayoutsTab from './tabs/PayoutsTab'
import SettingsTab from './tabs/SettingsTab'

export default function SellerAnalyticsClient() {
	const searchParams = useSearchParams()
	const router = useRouter()
	const tab = searchParams.get('tab')

	const validTabs = ['analytics', 'orders', 'products', 'payouts', 'settings']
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
			{activeTab === 'settings' && <SettingsTab />}
		</div>
	)
}
