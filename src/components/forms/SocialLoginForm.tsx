'use client'
import FacebookIcon from '@/assets/icons/facebook'
import { SocialLoginButton } from '@/components/ui/social-login-button'
import routes from '@/configs/routes'
import { handleAxiosError } from '@/lib/utils'
import { signInGoogle } from '@/services'
import { useGoogleLogin } from '@react-oauth/google'
import { useRouter } from 'next/navigation'
import React from 'react'
import { FcGoogle } from 'react-icons/fc'

interface SocialLoginFormProps {
	googleButtonText?: string
	facebookButtonText?: string
}

const SocialLoginForm: React.FC<SocialLoginFormProps> = ({
	googleButtonText = 'Sign In with Google',
	facebookButtonText = 'Sign In with Facebook',
}) => {
	const router = useRouter()
	const googleLogin = useGoogleLogin({
		onSuccess: async tokenResponse => {
			try {
				if (tokenResponse.access_token) {
					await signInGoogle(tokenResponse.access_token)
					router.push(routes.dashboard)
				}
			} catch (err) {
				handleAxiosError(err)
			}
		},
		onError: error => handleAxiosError(error),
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
