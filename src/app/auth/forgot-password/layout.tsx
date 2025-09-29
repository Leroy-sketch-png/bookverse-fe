import NotFoundPage from '@/app/not-found'
import Logo from '@/components/Logo'
import { decryptPayload } from '@/lib/utils'
import { headers } from 'next/headers'
import React from 'react'

export default async function ForgotPasswordLayout({
	children,
}: {
	children: React.ReactNode
}) {
	const headersList = await headers()
	const fullUrl = headersList.get('x-url') || ''
	const url = new URL(fullUrl, process.env.NEXT_PUBLIC_APP_URL)
	const token = url.searchParams.get('token')

	if (!token?.trim() || (token && !decryptPayload(token))) {
		return <NotFoundPage />
	}

	return (
		<div className='px-8 py-8 max-md:px-4'>
			<Logo />
			<div className='flex justify-center md:mt-16 mt-14'>
				<div className='w-[30rem] max-w-full'>{children}</div>
			</div>
		</div>
	)
}
