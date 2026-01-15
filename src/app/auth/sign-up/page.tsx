'use client'
import SocialLoginForm from '@/components/forms/SocialLoginForm'
import Logo from '@/components/Logo'
import DividerOr from '@/components/ui/divider-or'
import Loading from '@/components/ui/loading'
import { ScrollArea } from '@/components/ui/scroll-area'
import routes from '@/configs/routes'
import { useAuthStore } from '@/store'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import RightImage from './components/RightImage'
import SignUpForm from './components/SignUpForm'
import Spinner from '@/components/ui/spinner'

const SignUpPage = () => {
	const { isLoggedIn, hasHydrated } = useAuthStore()
	const [isPendingGoogleLogin, setIsPendingGoogleLogin] =
		useState<boolean>(false)
	const router = useRouter()

	// P6 Fix: Redirect logged-in users to dashboard instead of showing 404
	useEffect(() => {
		if (hasHydrated && isLoggedIn) {
			router.replace(routes.dashboard)
		}
	}, [hasHydrated, isLoggedIn, router])

	// Show loading during hydration or redirect
	if (!hasHydrated || isLoggedIn) {
		return <Loading />
	}

	return (
		<div className='flex lg:h-screen items-stretch justify-center'>
			{isPendingGoogleLogin && (
				<div className='absolute inset-0 bg-white/70 flex items-center justify-center z-50'>
					<Spinner />
				</div>
			)}

			<ScrollArea className='xl:w-[55%] lg:w-[52%] md:w-10/12 w-full'>
				<div className='xl:px-24 sm:px-8 px-4 md:px-16 py-12'>
					<Logo />

					<div className='mt-8'>
						<SignUpForm />
						<DividerOr className='md:mt-3 mt-2' />
						<SocialLoginForm
							googleButtonText='Sign Up with Google'
							setIsPendingGoogleLogin={setIsPendingGoogleLogin}
						/>
						<div
							className='flex items-center md:gap-2 gap-1 md:mt-4 mt-3 text-sm
					text-center justify-center'
						>
							<p>Already have an account?</p>
							<Link
								href={routes.logIn}
								className='hover:underline cursor-pointer text-copper'
							>
								Sign in
							</Link>
						</div>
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

export default SignUpPage
