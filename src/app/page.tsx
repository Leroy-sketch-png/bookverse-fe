'use client'
import Profile from '@/app/home/dashboard/components/Profile'
import LandingButtons from '@/components/buttons/LandingButtons'
import { MobileNav } from '@/components/header/MobileNavBar'
import { NavigationMenuDemo } from '@/components/header/NavigationMenuDemo'
import Logo from '@/components/Logo'
import LottieLanding from '@/components/LottieLanding'
import TypewriterLandingDescription from '@/components/TypewriterLandingDescription'
import { Button } from '@/components/ui/button'
import routes from '@/configs/routes'
import { useAuthStore } from '@/store'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const LandingPage = () => {
	const { isLoggedIn } = useAuthStore()

	const [showHeader, setShowHeader] = useState(true)
	const [lastScrollY, setLastScrollY] = useState(0)

	useEffect(() => {
		let ticking = false

		const update = () => {
			const currentScroll = window.scrollY

			if (currentScroll > lastScrollY && currentScroll > 80) {
				setShowHeader(false)
			} else if (currentScroll < lastScrollY) {
				setShowHeader(true)
			}

			setLastScrollY(currentScroll)

			ticking = false
		}

		const onScroll = () => {
			if (!ticking) {
				window.requestAnimationFrame(update)
				ticking = true
			}
		}

		window.addEventListener('scroll', onScroll)
		return () => window.removeEventListener('scroll', onScroll)
	}, [lastScrollY])

	return (
		<div className='relative flex flex-col md:gap-4 gap-3 md:h-screen'>
			<header
				className={`
    sticky top-0 z-50 flex items-center justify-between
    transition-transform duration-300 ease-in-out
    bg-white/90 backdrop-blur-sm shadow-sm
    md:px-6 px-4 py-4
    ${showHeader ? 'translate-y-0' : '-translate-y-full'}
  `}
			>
				<div className='flex w-full items-center justify-between md:hidden'>
					<MobileNav />
				</div>

				<div className='hidden md:flex w-full items-center justify-between gap-3'>
					<Logo />

					<NavigationMenuDemo />

					{isLoggedIn ? <Profile /> : <LandingButtons />}
				</div>
			</header>

			<div className='flex flex-1 h-full items-stretch justify-center md:gap-3 gap-2 md:p-6 p-4'>
				<div className='lg:w-6/12 xl:w-5/12 md:w-8/12 w-full px-6 sm:px-8 ml-2 flex flex-col justify-center md:gap-5 gap-4 md:pb-24 pb-14 md:text-left text-center'>
					<div className='flex flex-col relative'>
						<h1 className='md:text-4xl text-2xl font-bold text-[#11DCE8]'>
							BookVerse Hub
						</h1>
						<TypewriterLandingDescription />
					</div>

					<p className='md:text-base text-sm text-black/50'>
						BookVerse is a smart e-commerce platform designed to make
						discovering, buying, and enjoying books easier than ever. It offers
						personalized recommendations, seamless search, and a smooth shopping
						experience that connects readers with the stories they love. Whether
						you&apos;re exploring new genres, building your library, or finding
						your next favorite author, BookVerse brings the entire book world to
						your fingertips.
					</p>

					<Button className='group md:w-fit' asChild>
						<Link href={`${isLoggedIn ? routes.dashboard : routes.logIn}`}>
							Get Started
							<ArrowRight className='ml-2 h-5 transition-all mr-2 group-hover:ml-4 group-hover:mr-0 ease-out' />
						</Link>
					</Button>
				</div>

				<div className='flex-1 flex items-center max-lg:hidden overflow-hidden justify-center select-none'>
					<LottieLanding />
				</div>
			</div>
		</div>
	)
}

export default LandingPage
