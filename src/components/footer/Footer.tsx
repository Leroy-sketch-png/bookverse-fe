import React from 'react'
import Link from 'next/link'
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from 'react-icons/fa'

const FooterLink = ({ children, comingSoon = false, href }: { children: React.ReactNode; comingSoon?: boolean; href?: string }) => {
	if (href) {
		return (
			<Link href={href} className='text-sm text-white/50 hover:text-white transition-colors'>
				{children}
			</Link>
		)
	}
	return (
		<div 
			className={`font-oswald font-medium uppercase text-sm ${comingSoon ? 'text-white/50 cursor-not-allowed' : 'cursor-pointer hover:text-white/80'}`}
			title={comingSoon ? 'Coming Soon' : undefined}
		>
			{children}
			{comingSoon && <span className='ml-2 text-xs text-amber-400/80 normal-case'>(Soon)</span>}
		</div>
	)
}

const Footer = () => {
	return (
		<footer className='bg-black text-white pt-12 pb-8 md:pt-14 md:pb-10 lg:pt-16 lg:pb-12'>
			<div className='w-full max-w-7xl px-5 md:px-8 lg:px-10 mx-auto flex justify-between flex-col lg:flex-row gap-10 md:gap-12 lg:gap-16'>
				{/* LEFT START */}
				<div className='flex gap-8 md:gap-12 lg:gap-16 xl:gap-24 flex-col md:flex-row'>
					{/* MENU START */}
					<div className='flex flex-col gap-3 shrink-0'>
						<FooterLink comingSoon>Find a Store</FooterLink>
						<FooterLink comingSoon>Become a Partner</FooterLink>
						<FooterLink comingSoon>Subscribe to Newsletter</FooterLink>
						<FooterLink comingSoon>Send Feedback</FooterLink>
						<FooterLink comingSoon>Student Discounts</FooterLink>
					</div>
					{/* MENU END */}

					{/* NORMAL MENU START */}
					<div className='flex gap-8 md:gap-12 lg:gap-16 xl:gap-24 shrink-0'>
						{/* MENU START */}
						<div className='flex flex-col gap-3'>
							<div className='font-oswald font-medium uppercase text-sm'>
								Customer Support
							</div>
							<FooterLink comingSoon>Order Status</FooterLink>
							<FooterLink comingSoon>Shipping</FooterLink>
							<FooterLink comingSoon>Returns & Refunds</FooterLink>
							<FooterLink comingSoon>Payment Methods</FooterLink>
							<FooterLink href='/#contact'>Contact Us</FooterLink>
						</div>
						{/* MENU END */}

						{/* MENU START */}
						<div className='flex flex-col gap-3'>
							<div className='font-oswald font-medium uppercase text-sm'>
								About BookVerse
							</div>
							<FooterLink comingSoon>News & Events</FooterLink>
							<FooterLink comingSoon>Corporate Info</FooterLink>
							<FooterLink comingSoon>Careers</FooterLink>
							<FooterLink href='/#about'>Our Values</FooterLink>
						</div>
						{/* MENU END */}
					</div>
					{/* NORMAL MENU END */}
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
