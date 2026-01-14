'use client'
import NotFoundPage from '@/app/not-found'
import Logo from '@/components/Logo'
import Loading from '@/components/ui/loading'
import { ScrollArea } from '@/components/ui/scroll-area'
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

	if (!(isLoggedIn && accessToken.trim() && !user)) return <NotFoundPage />

	return (
		<div className='flex lg:h-screen items-stretch justify-center'>
			<ScrollArea className='xl:w-[43%] lg:w-[40%] md:w-10/12 w-full'>
				<div className='xl:px-20 sm:px-8 px-4 md:px-16 py-12'>
					<Logo className='select-none' />
					<div className='mt-8'>
						<SetupProfileForm />
					</div>
				</div>
			</ScrollArea>
			<div
				className='flex-1 flex items-center max-lg:hidden bg-parchment 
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
