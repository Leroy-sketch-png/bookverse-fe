'use client'
import SocialLoginForm from '@/components/forms/SocialLoginForm'
import Logo from '@/components/Logo'
import DividerOr from '@/components/ui/divider-or'
import Loading from '@/components/ui/loading'
import Spinner from '@/components/ui/spinner'
import routes from '@/configs/routes'
import { useAuthStore } from '@/store'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import LoginForm from './components/LoginForm'
import RightImage from './components/RightImage'

const SignInPage = () => {
	const [isPendingGoogleLogin, setIsPendingGoogleLogin] =
		useState<boolean>(false)
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const router = useRouter()

	// P6 Fix: Redirect logged-in users to dashboard instead of showing 404
	useEffect(() => {
		if (hasHydrated && isLoggedIn) {
			router.replace(routes.dashboard)
		}
	}, [hasHydrated, isLoggedIn, router])

	if (!hasHydrated || isLoggedIn) {
		return <Loading />
	}

	return (
		<div className='flex h-screen items-stretch justify-center'>
			{isPendingGoogleLogin && (
				<div className='absolute inset-0 bg-white/70 flex items-center justify-center z-50'>
					<Spinner />
				</div>
			)}

			<div className='lg:w-6/12 xl:w-5/12 md:w-8/12 w-full px-4 sm:px-16 py-10'>
				<Logo className='select-none' />
				<div className='mt-8'>
					<LoginForm />
					<DividerOr className='md:mt-3 mt-2' />
					<SocialLoginForm setIsPendingGoogleLogin={setIsPendingGoogleLogin} />
					<div
						className='flex items-center md:gap-2 gap-1 md:mt-4 mt-3 text-sm
					text-center justify-center'
					>
						<p>Don&apos;t have an account?</p>
						<Link
							href={routes.signUp}
							className='hover:underline cursor-pointer text-copper'
						>
							Sign up
						</Link>
					</div>
				</div>
			</div>
			<div
				className='flex-1 flex items-center max-lg:hidden bg-parchment 
            overflow-hidden justify-center select-none'
			>
				<RightImage />
			</div>
		</div>
	)
}

export default SignInPage
