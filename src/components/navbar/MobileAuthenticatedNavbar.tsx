'use client'

import { Menu } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import {
	Sheet,
	SheetClose,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from '@/components/ui/sheet'

export function MobileAuthenticatedNavbar() {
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

			<SheetContent side='right' className='w-64 sm:w-80'>
				<SheetHeader>
					<SheetTitle className='text-lg font-semibold text-slate-700'>
						Menu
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
			</SheetContent>
		</Sheet>
	)
}
