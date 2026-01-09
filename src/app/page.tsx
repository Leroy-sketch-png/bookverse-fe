'use client'
import Profile from '@/app/home/dashboard/components/Profile'
import LandingButtons from '@/components/buttons/LandingButtons'
import { BookverseNavbar } from '@/components/header/BookVerseNavBar'
import { MobileNav } from '@/components/header/MobileNavBar'
import Logo from '@/components/Logo'
import LottieLanding from '@/components/LottieLanding'
import AboutSection from '@/components/sections/AboutSection'
import CategoriesSection from '@/components/sections/CategoriesSection'
import ContactSection from '@/components/sections/ContactSection'
import { Button } from '@/components/ui/button'
import routes from '@/configs/routes'
import { useAuthStore, useUserStore } from '@/store'
import { ArrowRight } from 'lucide-react'
import Link from 'next/link'
import { Typewriter } from 'react-simple-typewriter'

const LandingPage = () => {
	const { isLoggedIn } = useAuthStore()
	const { user } = useUserStore()

	return (
		<div className='relative flex flex-col md:gap-4 gap-3 bg-white' id='home'>
			<header
				className='
    sticky top-0 z-50 flex items-center justify-between
    bg-white border-b border-black/5
    md:px-6 px-4 py-4
  '
			>
				<div className='flex w-full items-center justify-between md:hidden'>
					<MobileNav />
				</div>

				<div className='hidden md:flex w-full items-center justify-between gap-3'>
					<Logo />
					<BookverseNavbar />
					{isLoggedIn ? <Profile user={user} /> : <LandingButtons />}
				</div>
			</header>

			<div
				className='flex flex-1 h-full items-stretch justify-center 
			md:gap-3 gap-2 md:p-6 p-4'
			>
				<div
					className='lg:w-1/2 xl:w-5/12 w-full px-4 sm:px-6 
    flex flex-col md:gap-8 gap-6 md:pr-12'
				>
					<div className='flex flex-col relative'>
						<div className='inline-flex items-center gap-2'>
							<div
								className='w-3 h-8 bg-gradient-to-b from-cyan-400 
							to-blue-500 rounded-full'
							></div>
							<span
								className='text-sm font-semibold text-blue-600 
							uppercase tracking-wider'
							>
								Welcome to BookVerse Hub
							</span>
						</div>

						<h1 className='md:text-5xl text-3xl font-bold text-gray-900 leading-tight'>
							<span className='block'>Your Personal</span>

							<span
								className='block min-h-[1.2em]
		bg-gradient-to-r from-cyan-500 to-blue-600
		bg-clip-text text-transparent'
							>
								<Typewriter
									words={['Reading Universe']}
									loop={true}
									cursor
									cursorStyle='|'
									typeSpeed={80}
									deleteSpeed={40}
									delaySpeed={1500}
								/>
							</span>
						</h1>
					</div>

					<div className='space-y-4'>
						<p className='md:text-lg text-base text-gray-600 leading-relaxed'>
							BookVerse is a marketplace for book lovers — buy and sell
							new and pre-loved books with confidence. Discover your next
							great read from trusted sellers in our community.
						</p>

						<div className='w-20 h-[2px] bg-[#11DCE8] my-6 mx-auto md:mx-0 rounded-full' />

						<div className='grid grid-cols-2 gap-3 pt-4'>
							<div className='flex items-center gap-3'>
								<div className='w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center'>
									<span className='text-blue-600 text-lg'>📚</span>
								</div>
								<div>
									<div className='font-semibold text-gray-900'>
										Growing Library
									</div>
									<div className='text-sm text-gray-500'>Quality listings</div>
								</div>
							</div>

							<div className='flex items-center gap-3'>
								<div className='w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center'>
									<span className='text-purple-600 text-lg'>🛡️</span>
								</div>
								<div>
									<div className='font-semibold text-gray-900'>Trusted Sellers</div>
									<div className='text-sm text-gray-500'>
										Verified reviews
									</div>
								</div>
							</div>
						</div>
					</div>

					<div className='flex flex-col sm:flex-row gap-4'>
						{/* Primary CTA: Browse Books (for everyone) */}
						<Button
							className='group h-12 px-8 rounded-xl 
        bg-gradient-to-r from-blue-600 to-cyan-500
        hover:from-blue-700 hover:to-cyan-600
        hover:shadow-xl transform hover:-translate-y-0.5
        transition-all duration-300'
							asChild
						>
							<Link href={routes.dashboard}>
								<span className='flex items-center gap-2 font-semibold'>
									Browse Books
									<ArrowRight className='w-5 h-5 transition-transform group-hover:translate-x-1' />
								</span>
							</Link>
						</Button>
						{/* Secondary CTA: Get Started (guests only) */}
						{!isLoggedIn && (
							<Button
								variant='outline'
								className='h-12 px-8 rounded-xl border-2 border-blue-600 text-blue-600 
								hover:bg-blue-50 transition-all duration-300'
								asChild
							>
								<Link href={routes.signUp}>
									<span className='font-semibold'>Create Account</span>
								</Link>
							</Button>
						)}
					</div>
				</div>

				<div
					className='flex-1 flex max-lg:hidden overflow-hidden justify-center
				 select-none'
				>
					<div className='w-full h-[520px] xl:h-[600px]'>
						<LottieLanding />
					</div>
				</div>
			</div>

			<AboutSection />
			<CategoriesSection />
			<ContactSection />
		</div>
	)
}

export default LandingPage
