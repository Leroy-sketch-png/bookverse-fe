'use client'
import React from 'react'
import SideBar from './components/SideBar'

interface SellerAnalyticsLayoutProps {
	children: React.ReactNode
}

export default function SellerAnalyticsLayout({
	children,
}: SellerAnalyticsLayoutProps) {
	return (
		<main className='flex md:py-8 py-4'>
			<SideBar />
			<section className='relative flex-1 md:p-4 p-2'>{children}</section>
		</main>
	)
}
