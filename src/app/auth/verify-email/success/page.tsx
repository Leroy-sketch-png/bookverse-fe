'use client'
import NotFoundPage from '@/app/not-found'
import { Button } from '@/components/ui/button'
import routes from '@/configs/routes'
import { decryptPayload } from '@/lib/utils'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import CenterImage from './components/CenterImage'
import Loading from '@/components/ui/loading'
import { useAuthStore } from '@/store'

const VerifyEmailSuccessContent = () => {
	const { isLoggedIn, hasHydrated } = useAuthStore()
	const searchParams = useSearchParams()
	const token = searchParams.get('token')

	if (!hasHydrated) return <Loading />

	if (!token || (token && !decryptPayload(token)) || isLoggedIn) {
		return <NotFoundPage />
	}

	return (
		<div className='flex flex-col h-screen items-center justify-center text-center'>
			<div className='flex items-center max-lg:hidden overflow-hidden justify-center select-none'>
				<CenterImage />
			</div>

			<div className='flex flex-col items-center justify-center text-center'>
				<h1 className='text-2xl font-bold'>Email Verified Successfully</h1>
				<p className='md:text-sm text-xs text-parchment0'>
					Your email has been verified. You can now log in to your account.
				</p>
			</div>

			<Button
				className='mt-8 cursor-pointer bg-gold hover:bg-gold/90 text-charcoal'
				size='lg'
			>
				<Link href={routes.logIn}>Sign In</Link>
			</Button>
		</div>
	)
}

const VerifyEmailSuccessPage = () => {
	return (
		<Suspense fallback={<Loading />}>
			<VerifyEmailSuccessContent />
		</Suspense>
	)
}

export default VerifyEmailSuccessPage
