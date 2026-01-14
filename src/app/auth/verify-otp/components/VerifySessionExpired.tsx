'use client'
import { Button } from '@/components/ui/button'
import routes from '@/configs/routes'
import Link from 'next/link'

const VerifySessionExpired = () => {
	return (
		<div className='flex flex-col items-center justify-center text-center p-6 md:gap-2 gap-1'>
			<h1 className='text-2xl font-bold'>Verification Session Expired</h1>
			<p className='md:text-sm text-xs text-parchment0'>
				Your email verification session has expired. Please start the sign up
				process again.
			</p>

			<Button
				className='md:w-[80%] w-full md:mt-4 mt-2 cursor-pointer 
                        bg-gold hover:bg-gold/90 text-charcoal'
				size='lg'
			>
				<Link href={routes.signUp}>Sign Up Again</Link>
			</Button>
		</div>
	)
}

export default VerifySessionExpired
