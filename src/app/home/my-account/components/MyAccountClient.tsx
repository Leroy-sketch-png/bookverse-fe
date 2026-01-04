'use client'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'
import ProfileTab from './tabs/ProfileTab'
import OrderHistory from './tabs/OrderTab'
import SecureTab from '@/app/home/my-account/components/tabs/SecureTab'

export default function SellerAnalyticsClient() {
	const searchParams = useSearchParams()
	const router = useRouter()
	const tab = searchParams.get('tab')

	const validTabs = ['profile', 'orders', 'security']
	const isValid = validTabs.includes(tab ?? '')

	useEffect(() => {
		if (!isValid) {
			const params = new URLSearchParams(searchParams)
			params.set('tab', 'profile')
			router.replace(`?${params.toString()}`)
		}
	}, [tab, isValid, router, searchParams])

	const activeTab = isValid ? tab! : 'profile'

	return (
		<div className='sticky top-0'>
			{activeTab === 'profile' && <ProfileTab />}
			{activeTab === 'orders' && <OrderHistory />}
			{activeTab === 'security' && <SecureTab />}
		</div>
	)
}
