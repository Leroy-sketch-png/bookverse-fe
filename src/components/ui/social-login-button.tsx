import { Button } from '@/components/ui/button'
import React from 'react'

type SocialLoginButtonProps = {
	icon: React.ReactNode
	label: string
	onClick?: () => void
	className?: string
}

export const SocialLoginButton: React.FC<SocialLoginButtonProps> = ({
	icon,
	label,
	onClick,
	className = '',
}) => {
	return (
		<Button
			onClick={onClick}
			className={`flex items-center justify-center gap-2 w-full rounded-md border 
                px-4 py-2 text-sm font-medium bg-white 
                text-black hover:bg-parchment ${className}`}
		>
			{icon}
			<span>{label}</span>
		</Button>
	)
}
