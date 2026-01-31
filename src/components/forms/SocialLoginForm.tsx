'use client'
import { SocialLoginButton } from '@/components/ui/social-login-button'
import routes from '@/configs/routes'
import { useGoogle } from '@/hooks'
import { SignInGoogleResponse } from '@/lib/@types'
import { storage } from '@/lib/storage'
import { handleAxiosError } from '@/lib/utils'
import { getMe } from '@/services/users'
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
							// Defensive check: backend may return 200 OK with null result on auth failure
							if (!data.result?.token) {
								toast.error(data.message || 'Google authentication failed', {
									position: 'bottom-right',
								})
								return
							}
							toast.success('Login successful!', {
								position: 'bottom-right',
							})
							storage.setAccessToken(data.result.token)
							setIsLoggedIn(true)

							// Check for redirect after login (e.g., from checkout)
							const redirectUrl = sessionStorage.getItem('redirectAfterLogin')
							if (redirectUrl) {
								sessionStorage.removeItem('redirectAfterLogin')
								router.push(redirectUrl)
								return
							}

							/**
							 * Journey 3 Fix #4: Check if profile exists before redirecting.
							 * Before: Google OAuth → dashboard → flicker → profile setup.
							 * After: Check profile, go directly to correct destination.
							 */
							try {
								await getMe()
								// Profile exists, go to dashboard
								router.push(routes.dashboard)
							} catch (err: unknown) {
								const axiosErr = err as { response?: { data?: { message?: string } } }
								if (axiosErr?.response?.data?.message === 'Profile not found') {
									// New user, needs profile setup
									router.push(routes.setupProfile)
								} else {
									// Other error, try dashboard anyway
									router.push(routes.dashboard)
								}
							}
						},
						onError: (error) => {
							handleAxiosError(error)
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
