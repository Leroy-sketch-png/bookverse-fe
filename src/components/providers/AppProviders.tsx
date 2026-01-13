'use client'
import queryClientConfig from '@/configs/query-client-config'
import { WitnessProtection } from '@/lib/witness'
import { GoogleOAuthProvider } from '@react-oauth/google'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React, { useState, useEffect } from 'react'
import { OfflineBanner } from '@/components/OfflineBanner'
import { AuthSyncGuard } from './AuthSyncGuard'

interface AppProvidersProps {
	children: React.ReactNode
}

const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
	const [queryClient] = useState(() => new QueryClient(queryClientConfig))

	useEffect(() => {
		if (typeof window !== 'undefined' && process.env.NODE_ENV === 'development') {
			// eslint-disable-next-line @typescript-eslint/no-explicit-any
			(window as any).__REACT_QUERY_CLIENT__ = queryClient
		}
	}, [queryClient])

	return (
		<GoogleOAuthProvider
			clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ''}
		>
			<QueryClientProvider client={queryClient}>
				<AuthSyncGuard>
					<WitnessProtection
						showBadge={true}
						badgePosition="bottom-left"
						panicKey="F9"
					>
						{children}
					</WitnessProtection>
				</AuthSyncGuard>
				<OfflineBanner />
			</QueryClientProvider>
		</GoogleOAuthProvider>
	)
}

export default AppProviders
