import React from 'react'
import Link from 'next/link'
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from 'react-icons/fa'

/**
 * Footer link component - ALL links must work. No "Coming Soon" allowed.
 */
const FooterLink = ({ children, href }: { children: React.ReactNode; href: string }) => (
	<Link href={href} className='text-sm text-white/50 hover:text-white transition-colors'>
		{children}
	</Link>
)

const Footer = () => {
	return (
		<footer className='bg-black text-white pt-12 pb-8 md:pt-14 md:pb-10 lg:pt-16 lg:pb-12'>
			<div className='w-full max-w-7xl px-5 md:px-8 lg:px-10 mx-auto flex justify-between flex-col lg:flex-row gap-10 md:gap-12 lg:gap-16'>
				{/* LEFT START */}
				<div className='flex gap-8 md:gap-12 lg:gap-16 xl:gap-24 flex-col md:flex-row'>
					{/* Quick Links */}
					<div className='flex flex-col gap-3 shrink-0'>
						<div className='font-oswald font-medium uppercase text-sm'>
							Quick Links
						</div>
						<FooterLink href='/home/dashboard'>Browse Books</FooterLink>
						<FooterLink href='/onboarding/seller'>Sell Your Books</FooterLink>
						<FooterLink href='/#contact'>Contact Us</FooterLink>
						<FooterLink href='/#about'>About Us</FooterLink>
					</div>

					{/* Customer Support */}
					<div className='flex flex-col gap-3'>
						<div className='font-oswald font-medium uppercase text-sm'>
							Customer Support
						</div>
						<FooterLink href='/home/my-account'>My Orders</FooterLink>
						<FooterLink href='/policies/shipping'>Shipping Policy</FooterLink>
						<FooterLink href='/policies/returns'>Returns & Refunds</FooterLink>
						<FooterLink href='/policies/payments'>Payment Methods</FooterLink>
					</div>

					{/* About BookVerse */}
					<div className='flex flex-col gap-3'>
						<div className='font-oswald font-medium uppercase text-sm'>
							About BookVerse
						</div>
						<FooterLink href='/#about'>Our Mission</FooterLink>
						<FooterLink href='/policies/terms'>Terms of Service</FooterLink>
						<FooterLink href='/policies/privacy'>Privacy Policy</FooterLink>
					</div>
				</div>
				{/* LEFT END */}

				{/* RIGHT START - Social Icons */}
				<div className='flex gap-3 md:gap-4 justify-center lg:justify-start'>
					<div className='w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/25 flex items-center justify-center text-black hover:bg-white/50 cursor-pointer transition-colors'>
						<FaFacebookF size={18} className='md:w-5 md:h-5' />
					</div>
					<div className='w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/25 flex items-center justify-center text-black hover:bg-white/50 cursor-pointer transition-colors'>
						<FaTwitter size={18} className='md:w-5 md:h-5' />
					</div>
					<div className='w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/25 flex items-center justify-center text-black hover:bg-white/50 cursor-pointer transition-colors'>
						<FaYoutube size={18} className='md:w-5 md:h-5' />
					</div>
					<div className='w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/25 flex items-center justify-center text-black hover:bg-white/50 cursor-pointer transition-colors'>
						<FaInstagram size={18} className='md:w-5 md:h-5' />
					</div>
				</div>
				{/* RIGHT END */}
			</div>

			<div className='w-full max-w-7xl px-5 md:px-8 lg:px-10 mx-auto flex justify-between mt-8 md:mt-10 lg:mt-12 flex-col md:flex-row gap-4 md:gap-0'>
				{/* LEFT START */}
				<div className='text-xs md:text-sm text-white/50 hover:text-white cursor-pointer text-center md:text-left transition-colors'>
					© 2025 BookVerse. All Rights Reserved.
				</div>
				{/* LEFT END */}

				{/* RIGHT START */}
				<div className='flex gap-3 md:gap-5 text-center md:text-left flex-wrap justify-center md:justify-end'>
					<div className='text-xs md:text-sm text-white/50 hover:text-white cursor-pointer transition-colors'>
						Guides
					</div>
					<div className='text-xs md:text-sm text-white/50 hover:text-white cursor-pointer transition-colors'>
						Terms of Sale
					</div>
					<div className='text-xs md:text-sm text-white/50 hover:text-white cursor-pointer transition-colors'>
						Terms of Use
					</div>
					<div className='text-xs md:text-sm text-white/50 hover:text-white cursor-pointer transition-colors'>
						Privacy Policy
					</div>
				</div>
				{/* RIGHT END */}
			</div>
		</footer>
	)
}

export default Footer
