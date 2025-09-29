'use client'
import NotFoundPage from '@/app/not-found'
import Logo from '@/components/Logo'
import Loading from '@/components/ui/loading'
import useAuth from '@/hooks/use-auth'
import { decryptPayload } from '@/lib/utils'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import RightImage from './components/RightImage'
import VerifyOtpForm from './components/VerifyOtpForm'

const VerifyOtpContent = () => {
	const { isLoggedIn } = useAuth()
	const searchParams = useSearchParams()
	const token = searchParams.get('token')

	if (!token || (token && !decryptPayload(token)) || isLoggedIn) {
		return <NotFoundPage />
	}

	return (
		<div className='flex h-screen items-stretch justify-center'>
			<div className='lg:w-6/12 xl:w-5/12 md:w-8/12 w-full px-4 sm:px-16 py-10'>
				<Logo className='select-none' />
				<div className='flex flex-col items-center justify-center md:h-[80%] h-full sm:px-10'>
					<VerifyOtpForm />
				</div>
			</div>
			<div
				className='flex-1 flex items-center max-lg:hidden bg-slate-50 
            overflow-hidden justify-center select-none'
			>
				<RightImage />
			</div>
		</div>
	)
}

const VerifyOtpPage = () => {
	return (
		<Suspense fallback={<Loading />}>
			<VerifyOtpContent />
		</Suspense>
	)
}

export default VerifyOtpPage
