import PollingClientWrapper from '@/components/PollingClientWrapper'
import React from 'react'

export default function DashboardHomeLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<>
			<PollingClientWrapper />
			{children}
		</>
	)
}
