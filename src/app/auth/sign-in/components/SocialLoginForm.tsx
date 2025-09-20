'use client'
import { SocialLoginButton } from '@/components/ui/social-login-button'
import React from 'react'
import { FcGoogle } from 'react-icons/fc'
import FacebookIcon from '@/assets/icons/facebook'

const SocialLoginForm = () => {
	return (
		<div className='mt-3 flex flex-col md:gap-3 gap-2'>
			<SocialLoginButton
				icon={<FcGoogle size={20} />}
				label='Sign In with Google'
				className='cursor-pointer'
				onClick={() => {}}
			/>

			<SocialLoginButton
				icon={<FacebookIcon />}
				label='Sign In with Facebook'
				className='cursor-pointer'
				onClick={() => {}}
			/>
		</div>
	)
}

export default SocialLoginForm
