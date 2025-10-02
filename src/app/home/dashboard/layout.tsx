'use client'

import { ReactNode } from 'react'
import { Home, ShoppingCart, User } from 'lucide-react'
import Link from 'next/link'

interface AppLayoutProps {
	children: ReactNode
}

const AppLayout = ({ children }: AppLayoutProps) => {
	return (
		<div className='flex flex-col min-h-screen bg-white'>
			<header className='flex items-center justify-between px-4 py-3 shadow-sm'>
				<button className='text-gray-600'>
					<span className='sr-only'>Search</span>🔍
				</button>
				<h1 className='font-semibold text-lg'>Home</h1>
				<button className='text-gray-600'>🔔</button>
			</header>

			<main className='flex-1 overflow-y-auto'>{children}</main>

			<nav className='flex justify-around items-center py-2 border-t bg-white'>
				<Link href='/' className='flex flex-col items-center text-blue-500'>
					<Home className='h-5 w-5' />
					<span className='text-xs'>Home</span>
				</Link>
				<Link href='/cart' className='flex flex-col items-center text-gray-500'>
					<ShoppingCart className='h-5 w-5' />
					<span className='text-xs'>Cart</span>
				</Link>
				<Link
					href='/profile'
					className='flex flex-col items-center text-gray-500'
				>
					<User className='h-5 w-5' />
					<span className='text-xs'>Profile</span>
				</Link>
			</nav>
		</div>
	)
}

export default AppLayout
