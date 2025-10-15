'use client'
import { useEffect, useState } from 'react'
import Logo from '@/components/Logo'
import LottieLanding from '@/components/LottieLanding'
import TypewriterLandingDescription from '@/components/TypewriterLandingDescription'
import { Button } from '@/components/ui/button'
import routes from '@/configs/routes'
import { useAuthStore } from '@/store'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import Profile from '@/app/home/dashboard/components/Profile'
import { NavigationMenuDemo } from '@/components/header/NavigationMenuDemo'
import { MobileNav } from '@/components/header/MobileNavBar'

const LandingPage = () => {
	const { isLoggedIn } = useAuthStore()
	const [isScrolled, setIsScrolled] = useState(false)

	useEffect(() => {
		const handleScroll = () => setIsScrolled(window.scrollY > 10)
		window.addEventListener('scroll', handleScroll)
		return () => window.removeEventListener('scroll', handleScroll)
	}, [])

	return (
		<div className='relative flex flex-col md:gap-4 gap-3 md:h-screen'>
			<header
				className={`sticky top-0 z-50 flex items-center justify-between transition-all duration-300 ease-in-out
  shadow-sm bg-white/90 backdrop-blur-sm 
  ${isScrolled ? 'py-2 md:py-2 shadow-md' : 'py-4 md:py-5'} md:px-6 px-4`}
			>
				<div className='flex w-full items-center justify-between md:hidden'>
					<Logo
						className={`transition-transform duration-300 ${
							isScrolled ? 'scale-90' : 'scale-100'
						}`}
					/>
					<MobileNav />
				</div>

				<div className='hidden md:flex w-full items-center justify-between gap-3'>
					<Logo
						className={`transition-transform duration-300 ${
							isScrolled ? 'scale-90' : 'scale-100'
						}`}
					/>

					<NavigationMenuDemo />

					{isLoggedIn ? (
						<Profile />
					) : (
						<div className='flex items-center justify-center gap-2'>
							<Button className='cursor-pointer' variant='outline' asChild>
								<Link href={routes.logIn}>Login</Link>
							</Button>

							<Button className='cursor-pointer' asChild>
								<Link href={routes.signUp}>Register</Link>
							</Button>
						</div>
					)}
				</div>
			</header>

			<div className='flex flex-1 h-full items-stretch justify-center md:gap-3 gap-2 md:p-6 p-4'>
				<div
					className='lg:w-6/12 xl:w-5/12 md:w-8/12 w-full px-6 sm:px-8 ml-2
				flex flex-col justify-center md:gap-5 gap-4 md:pb-24 pb-14 md:text-left text-center'
				>
					<div className='flex flex-col relative'>
						<h1 className='md:text-4xl text-2xl font-bold text-[#11DCE8]'>
							BookVerse Hub
						</h1>
						<TypewriterLandingDescription />
					</div>

					<p className='md:text-base text-sm text-black/50'>
						BookVerse is a smart e-commerce platform designed to make
						discovering, buying, and enjoying books easier than ever. With
						intelligent recommendations, readers can quickly find titles that
						match their interests and needs. The platform also connects authors,
						publishers, and readers in one seamless ecosystem. BookVerse is
						where technology meets the love of reading.
					</p>

					<Button className='group md:w-fit' asChild>
						<Link href={`${isLoggedIn ? routes.dashboard : routes.logIn}`}>
							Get Started
							<ArrowRight className='ml-2 h-5 transition-all mr-2 group-hover:ml-4 group-hover:mr-0 ease-out' />
						</Link>
					</Button>
				</div>

				<div
					className='flex-1 flex items-center max-lg:hidden
            overflow-hidden justify-center select-none'
				>
					<LottieLanding />
				</div>
			</div>
		</div>
	)
}

export default LandingPage
