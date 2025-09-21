'use client'
import FacebookIcon from '@/assets/icons/facebook'
import { SocialLoginButton } from '@/components/ui/social-login-button'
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
	return (
		<div className='mt-3 flex flex-col md:gap-3 gap-2'>
			<SocialLoginButton
				icon={<FcGoogle size={20} />}
				label={googleButtonText}
				className='cursor-pointer'
				onClick={() => {}}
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
