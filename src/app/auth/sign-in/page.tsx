'use client'
import LoginForm from '@/app/auth/sign-in/components/LoginForm'
import NotFoundPage from '@/app/not-found'
import SocialLoginForm from '@/components/forms/SocialLoginForm'
import Logo from '@/components/Logo'
import DividerOr from '@/components/ui/divider-or'
import Loading from '@/components/ui/loading'
import routes from '@/configs/routes'
import { useAuthStore } from '@/store'
import Link from 'next/link'
import RightImage from './components/RightImage'

const SignInPage = () => {
	const { isLoggedIn, hasHydrated } = useAuthStore()

	if (!hasHydrated) {
		return <Loading />
	}

	if (isLoggedIn) return <NotFoundPage />

	return (
		<div className='flex h-screen items-stretch justify-center'>
			<div className='lg:w-6/12 xl:w-5/12 md:w-8/12 w-full px-4 sm:px-16 py-10'>
				<Logo className='select-none' />
				<div className='mt-8'>
					<LoginForm />
					<DividerOr className='md:mt-3 mt-2' />
					<SocialLoginForm />
					<div
						className='flex items-center md:gap-2 gap-1 md:mt-4 mt-3 text-sm
					text-center justify-center'
					>
						<p>Don&apos;t have an account?</p>
						<Link
							href={routes.signUp}
							className='hover:underline cursor-pointer text-[#11DCE8]'
						>
							Sign up
						</Link>
					</div>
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

export default SignInPage
