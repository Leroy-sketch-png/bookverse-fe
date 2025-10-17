'use client'
import { Button } from '@/components/ui/button'
import routes from '@/configs/routes'
import Link from 'next/link'

const LandingButtons = () => {
	return (
		<div className='flex items-center justify-center gap-2 flex-col md:flex-row'>
			<Button className='cursor-pointer' variant='outline' asChild>
				<Link href={routes.logIn}>Login</Link>
			</Button>

			<Button className='cursor-pointer' asChild>
				<Link href={routes.signUp}>Register</Link>
			</Button>
		</div>
	)
}

export default LandingButtons
