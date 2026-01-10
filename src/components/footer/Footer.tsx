import React from 'react'
import { FaFacebookF, FaTwitter, FaYoutube, FaInstagram } from 'react-icons/fa'

const FooterLink = ({ children, comingSoon = false }: { children: React.ReactNode; comingSoon?: boolean }) => (
	<div 
		className={`font-oswald font-medium uppercase text-sm ${comingSoon ? 'text-white/50 cursor-not-allowed' : 'cursor-pointer hover:text-white/80'}`}
		title={comingSoon ? 'Coming Soon' : undefined}
	>
		{children}
		{comingSoon && <span className='ml-2 text-xs text-amber-400/80 normal-case'>(Soon)</span>}
	</div>
)

const Footer = () => {
	return (
		<footer className='bg-black text-white pt-14 pb-3'>
			<div className='w-full px-5 md:px-10 mx-auto flex justify-between flex-col md:flex-row gap-12 md:gap-0'>
				{/* LEFT START */}
				<div className='flex gap-12 md:gap-16 lg:gap-24 flex-col md:flex-row'>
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
					<div className='flex gap-12 md:gap-16 lg:gap-24 shrink-0'>
						{/* MENU START */}
						<div className='flex flex-col gap-3'>
							<div className='font-oswald font-medium uppercase text-sm'>
								Customer Support
							</div>
							<div className='text-sm text-white/50 hover:text-white cursor-pointer'>
								Order Status
							</div>
							<div className='text-sm text-white/50 hover:text-white cursor-pointer'>
								Shipping
							</div>
							<div className='text-sm text-white/50 hover:text-white cursor-pointer'>
								Returns & Refunds
							</div>
							<div className='text-sm text-white/50 hover:text-white cursor-pointer'>
								Payment Methods
							</div>
							<div className='text-sm text-white/50 hover:text-white cursor-pointer'>
								Contact Us
							</div>
						</div>
						{/* MENU END */}

						{/* MENU START */}
						<div className='flex flex-col gap-3'>
							<div className='font-oswald font-medium uppercase text-sm'>
								About BookVerse
							</div>
							<div className='text-sm text-white/50 hover:text-white cursor-pointer'>
								News & Events
							</div>
							<div className='text-sm text-white/50 hover:text-white cursor-pointer'>
								Corporate Info
							</div>
							<div className='text-sm text-white/50 hover:text-white cursor-pointer'>
								Careers
							</div>
							<div className='text-sm text-white/50 hover:text-white cursor-pointer'>
								Our Values
							</div>
						</div>
						{/* MENU END */}
					</div>
					{/* NORMAL MENU END */}
				</div>
				{/* LEFT END */}

				{/* RIGHT START */}
				<div className='flex gap-4 justify-center md:justify-start'>
					<div className='w-10 h-10 rounded-full bg-white/25 flex items-center justify-center text-black hover:bg-white/50 cursor-pointer'>
						<FaFacebookF size={20} />
					</div>
					<div className='w-10 h-10 rounded-full bg-white/25 flex items-center justify-center text-black hover:bg-white/50 cursor-pointer'>
						<FaTwitter size={20} />
					</div>
					<div className='w-10 h-10 rounded-full bg-white/25 flex items-center justify-center text-black hover:bg-white/50 cursor-pointer'>
						<FaYoutube size={20} />
					</div>
					<div className='w-10 h-10 rounded-full bg-white/25 flex items-center justify-center text-black hover:bg-white/50 cursor-pointer'>
						<FaInstagram size={20} />
					</div>
				</div>
				{/* RIGHT END */}
			</div>

			<div className='w-full px-5 md:px-10 mx-auto flex justify-between mt-10 flex-col md:flex-row gap-2.5 md:gap-0'>
				{/* LEFT START */}
				<div className='text-xs text-white/50 hover:text-white cursor-pointer text-center md:text-left'>
					© 2025 BookVerse. All Rights Reserved.
				</div>
				{/* LEFT END */}

				{/* RIGHT START */}
				<div className='flex gap-2 md:gap-5 text-center md:text-left flex-wrap justify-center'>
					<div className='text-xs text-white/50 hover:text-white cursor-pointer'>
						Guides
					</div>
					<div className='text-xs text-white/50 hover:text-white cursor-pointer'>
						Terms of Sale
					</div>
					<div className='text-xs text-white/50 hover:text-white cursor-pointer'>
						Terms of Use
					</div>
					<div className='text-xs text-white/50 hover:text-white cursor-pointer'>
						Privacy Policy
					</div>
				</div>
				{/* RIGHT END */}
			</div>
		</footer>
	)
}

export default Footer
