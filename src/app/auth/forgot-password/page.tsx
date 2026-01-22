'use client'

import { decryptPayload } from '@/lib/utils'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import ForgotPasswordForm from './components/ForgotPasswordForm'

function ForgotPasswordContent() {
	const searchParams = useSearchParams()
	const token = searchParams.get('token')
	
	// Decrypt the token to get the pre-filled email (if coming from login page)
	let prefilledEmail = ''
	if (token) {
		try {
			const decoded = decryptPayload(token) as { emailOrUsername?: string }
			if (decoded?.emailOrUsername) {
				prefilledEmail = decoded.emailOrUsername
			}
		} catch {
			// Invalid token - just show empty form
		}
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
