'use client'

import { decryptPayload } from '@/lib/utils'
import { useSearchParams } from 'next/navigation'
import { Suspense, useEffect, useState } from 'react'
import ForgotPasswordForm from './components/ForgotPasswordForm'

function ForgotPasswordContent() {
	const searchParams = useSearchParams()
	const token = searchParams.get('token')
	const [prefilledEmail, setPrefilledEmail] = useState('')
	const [isReady, setIsReady] = useState(false)
	
	useEffect(() => {
		// Only process token if it exists
		if (token) {
			try {
				const decoded = decryptPayload(token) as { emailOrUsername?: string }
				if (decoded?.emailOrUsername) {
					setPrefilledEmail(decoded.emailOrUsername)
				}
			} catch {
				// Invalid token - ignore and show empty form
			}
			
			// Clear the token from URL to prevent stale ghost on refresh/bookmark
			// Use replaceState to avoid adding to browser history
			const url = new URL(window.location.href)
			url.searchParams.delete('token')
			window.history.replaceState({}, '', url.pathname)
		}
		setIsReady(true)
	}, [token])

	if (!isReady) {
		return <div className="text-center">Loading...</div>
	}

	return <ForgotPasswordForm prefilledEmail={prefilledEmail} />
}

const ForgotPasswordPage = () => {
	return (
		<Suspense fallback={<div className="text-center">Loading...</div>}>
			<ForgotPasswordContent />
		</Suspense>
	)
}

export default ForgotPasswordPage
