'use client'

import { ReactNode } from 'react'
import Link from 'next/link'
import { Home, ShoppingCart, User, Search } from 'lucide-react'
import { usePathname } from 'next/navigation'

interface HomeLayoutProps {
	children: ReactNode
}

export default function HomeLayout({ children }: HomeLayoutProps) {
	const pathname = usePathname()

	const isActive = (paths: string[]) => {
		return paths.some(path => pathname === path)
	}

	return (
		<div>
			<div className='min-h-screen bg-white pb-16'>{children}</div>
			{/* 
			<nav className='flex justify-around items-center py-2 border-t bg-white fixed bottom-0 left-0 right-0'>
				<Link
					href='/home/dashboard'
					className={`flex flex-col items-center ${isActive(['/home/dashboard', '/home']) ? 'text-blue-500' : 'text-gray-500'}`}
				>
					<Home className='h-5 w-5' />
					<span className='text-xs'>Home</span>
				</Link>
				<Link
					href='/home/search'
					className={`flex flex-col items-center ${isActive(['/home/search']) ? 'text-blue-500' : 'text-gray-500'}`}
				>
					<Search className='h-5 w-5' />
					<span className='text-xs'>Search</span>
				</Link>
				<Link
					href='/cart'
					className={`flex flex-col items-center ${isActive(['/cart']) ? 'text-blue-500' : 'text-gray-500'}`}
				>
					<ShoppingCart className='h-5 w-5' />
					<span className='text-xs'>Cart</span>
				</Link>
				<Link
					href='/profile'
					className={`flex flex-col items-center ${isActive(['/profile']) ? 'text-blue-500' : 'text-gray-500'}`}
				>
					<User className='h-5 w-5' />
					<span className='text-xs'>Profile</span>
				</Link>
			</nav> */}
		</div>
	)
}
