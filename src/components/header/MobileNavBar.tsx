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
import { useAuthStore, useUserStore } from '@/store'
import { Menu } from 'lucide-react'
import Link from 'next/link'
import { useStore } from 'zustand'

export function MobileNav() {
	const tabs = [
		{ title: 'Home', id: 'home' },
		{ title: 'About', id: 'about' },
		{ title: 'Categories', id: 'categories' },
		{ title: 'Blog', id: 'blog' },
		{ title: 'Contact', id: 'contact' },
	]

	const scrollTo = (id: string) => {
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
	}
	const { isLoggedIn } = useAuthStore()
	const { user } = useUserStore()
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
					{tabs.map(tab => (
						<SheetClose asChild key={tab.id}>
							<button
								onClick={() => scrollTo(tab.id)}
								className='
			relative text-base font-medium text-slate-700
			hover:text-[#11DCE8]
			after:absolute after:left-1/2 after:-bottom-1
			after:h-[2px] after:w-0 after:bg-[#11DCE8]
			after:transition-all after:duration-300
			after:-translate-x-1/2
			hover:after:w-full
		'
							>
								{tab.title}
							</button>
						</SheetClose>
					))}
				</nav>

				{isLoggedIn ? (
					<div className='flex flex-col items-center justify-center mt-14'>
						<Profile user={user} />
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
