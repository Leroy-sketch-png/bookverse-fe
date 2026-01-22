import Logo from '@/components/Logo'
import React from 'react'

export default async function ForgotPasswordLayout({
	children,
}: {
	children: React.ReactNode
}) {
	// Token validation moved to page.tsx - layout just provides structure
	// Token is optional: with token = pre-fill email, without = manual entry

	return (
		<div className='px-8 py-8 max-md:px-4'>
			<Logo />
			<div className='flex justify-center md:mt-16 mt-14'>
				<div className='w-[30rem] max-w-full'>{children}</div>
			</div>
		</div>
	)
}
