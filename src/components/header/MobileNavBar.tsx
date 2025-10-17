'use client'

import Profile from '@/app/home/dashboard/components/Profile'
import Logo from '@/components/Logo'
import { Button } from '@/components/ui/button'
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet'
import routes from '@/configs/routes'
import { useAuthStore } from '@/store'
import { Menu } from 'lucide-react'
import Link from 'next/link'

export function MobileNav() {
	const { isLoggedIn } = useAuthStore()
	return (
		<Sheet>
			<SheetTrigger asChild>
				<Button
					variant='ghost'
					size='icon'
					className='md:hidden hover:bg-transparent focus-visible:ring-0'
				>
					<Menu className='h-6 w-6' />
					<span className='sr-only'>Open menu</span>
				</Button>
			</SheetTrigger>

			<SheetContent side='right' className='w-75 sm:w-80'>
				<SheetHeader>
					<SheetTitle className='text-lg font-semibold text-slate-700'>
						<Logo />
					</SheetTitle>
				</SheetHeader>

				<nav className='mt-6 flex flex-col items-center justify-center gap-4'>
					<SheetClose asChild>
						<Link
							href='/'
							className='text-base font-medium text-slate-700 hover:text-[#11DCE8]'
						>
							Home
						</Link>
					</SheetClose>

					<SheetClose asChild>
						<Link
							href='/books'
							className='text-base font-medium text-slate-700 hover:text-[#11DCE8]'
						>
							Books
						</Link>
					</SheetClose>

					<SheetClose asChild>
						<Link
							href='/about'
							className='text-base font-medium text-slate-700 hover:text-[#11DCE8]'
						>
							About
						</Link>
					</SheetClose>

					<SheetClose asChild>
						<Link
							href='/contact'
							className='text-base font-medium text-slate-700 hover:text-[#11DCE8]'
						>
							Contact
						</Link>
					</SheetClose>
				</nav>

				{isLoggedIn ? (
					<div className='flex flex-col items-center justify-center mt-14'>
						<Profile />
					</div>
				) : (
					<div
						className='flex items-center justify-center gap-3 flex-col
				px-10 mt-14'
					>
						<Button className='cursor-pointer w-full' variant='outline' asChild>
							<Link href={routes.logIn}>Login</Link>
						</Button>

						<Button className='cursor-pointer w-full' asChild>
							<Link href={routes.signUp}>Register</Link>
						</Button>
					</div>
				)}
			</SheetContent>
		</Sheet>
	)
}
