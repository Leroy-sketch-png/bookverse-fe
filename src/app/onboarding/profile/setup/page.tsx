'use client'
import NotFoundPage from '@/app/not-found'
import Logo from '@/components/Logo'
import Loading from '@/components/ui/loading'
import { useAuthStore, useUserStore } from '@/store'
import { Suspense, useEffect, useState } from 'react'
import RightImage from './components/RightImage'
import SetupProfileForm from './components/SetupProfileForm'

const ProfileSetupContent = () => {
	const [accessToken, setAccessToken] = useState<string | null>(null)
	const { isLoggedIn, hasHydrated } = useAuthStore()
	const { user } = useUserStore()

	useEffect(() => {
		const storedAccessToken = localStorage.getItem('accessToken')
		setAccessToken(storedAccessToken ?? '')
	}, [])

	if (!hasHydrated || accessToken === null) {
		return <Loading />
	}

	if (!(isLoggedIn && accessToken.trim() && user)) return <NotFoundPage />

	return (
		<div className='flex h-screen items-stretch justify-center'>
			<div className='lg:w-6/12 xl:w-5/12 md:w-8/12 w-full px-4 sm:px-16 py-10'>
				<Logo className='select-none' />
				<div className='mt-8'>
					<SetupProfileForm />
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

const ProfileSetupPage = () => {
	return (
		<Suspense fallback={<Loading />}>
			<ProfileSetupContent />
		</Suspense>
	)
}

export default ProfileSetupPage
