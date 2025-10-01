'use client'
import FacebookIcon from '@/assets/icons/facebook'
import { SocialLoginButton } from '@/components/ui/social-login-button'
import routes from '@/configs/routes'
import { useGoogle } from '@/hooks'
import { SignInGoogleResponse } from '@/lib/types'
import { handleAxiosError } from '@/lib/utils'
import { useAuthStore } from '@/store'
import { useGoogleLogin } from '@react-oauth/google'
import { useRouter } from 'next/navigation'
import React, { useEffect } from 'react'
import { FcGoogle } from 'react-icons/fc'
import { toast } from 'react-toastify'

interface SocialLoginFormProps {
	googleButtonText?: string
	facebookButtonText?: string
	setIsPendingGoogleLogin: (isPendingGoogleLogin: boolean) => void
}

const SocialLoginForm: React.FC<SocialLoginFormProps> = ({
	googleButtonText = 'Sign In with Google',
	facebookButtonText = 'Sign In with Facebook',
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
							if (!data.code) {
								toast.success('Login successful!', {
									position: 'bottom-right',
								})
								localStorage.setItem('accessToken', data.result.token)
								setIsLoggedIn(true)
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

			<SocialLoginButton
				icon={<FacebookIcon />}
				label={facebookButtonText}
				className='cursor-pointer'
				onClick={() => {}}
			/>
		</div>
	)
}

export default SocialLoginForm
