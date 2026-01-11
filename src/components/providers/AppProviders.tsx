'use client'
import queryClientConfig from '@/configs/query-client-config'
import { GoogleOAuthProvider } from '@react-oauth/google'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import React, { useState } from 'react'
import { OfflineBanner } from '@/components/OfflineBanner'

interface AppProvidersProps {
	children: React.ReactNode
}

const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
	const [queryClient] = useState(() => new QueryClient(queryClientConfig))
	return (
		<GoogleOAuthProvider
			clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ''}
		>
			<QueryClientProvider client={queryClient}>
				{children}
				<OfflineBanner />
			</QueryClientProvider>
		</GoogleOAuthProvider>
	)
}

export default AppProviders
