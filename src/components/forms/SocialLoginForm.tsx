'use client'
import { SocialLoginButton } from '@/components/ui/social-login-button'
import routes from '@/configs/routes'
import { useGoogle } from '@/hooks'
import { SignInGoogleResponse } from '@/lib/@types'
import { handleAxiosError } from '@/lib/utils'
import { useAuthStore } from '@/store'
import { useGoogleLogin } from '@react-oauth/google'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'
import { FcGoogle } from 'react-icons/fc'
import { toast } from 'react-toastify'

interface SocialLoginFormProps {
	googleButtonText?: string
	setIsPendingGoogleLogin: (isPendingGoogleLogin: boolean) => void
}

const SocialLoginForm: React.FC<SocialLoginFormProps> = ({
	googleButtonText = 'Sign In with Google',
	setIsPendingGoogleLogin,
}) => {
	const { setIsLoggedIn } = useAuthStore()
	const router = useRouter()
	const { mutate, isPending } = useGoogle()

	useEffect(() => {
		setIsPendingGoogleLogin(isPending)
	}, [isPending, setIsPendingGoogleLogin])

	const googleLogin = useGoogleLogin({
		flow: 'auth-code',
		onSuccess: async response => {
			try {
				if (response.code) {
					mutate(response.code, {
						onSuccess: async (data: SignInGoogleResponse) => {
							toast.success('Login successful!', {
								position: 'bottom-right',
							})
							localStorage.setItem('accessToken', data.result.token)
							setIsLoggedIn(true)
							// Check for redirect after login (e.g., from checkout)
							const redirectUrl = sessionStorage.getItem('redirectAfterLogin')
							if (redirectUrl) {
								sessionStorage.removeItem('redirectAfterLogin')
								router.push(redirectUrl)
							} else {
								router.push(routes.dashboard)
							}
						},
					})
				}
			} catch (err) {
				handleAxiosError(err)
			}
		},
		onError: error => {
			handleAxiosError(error)
		},
	})

	return (
		<div className='mt-3 flex flex-col md:gap-3 gap-2'>
			<SocialLoginButton
				icon={<FcGoogle size={20} />}
				label={googleButtonText}
				className='cursor-pointer'
				onClick={() => googleLogin()}
			/>
			{/* Facebook OAuth removed - only show when backend support exists */}
		</div>
	)
}

export default SocialLoginForm
