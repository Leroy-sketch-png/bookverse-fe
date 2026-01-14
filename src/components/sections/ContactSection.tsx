'use client'

import { Mail, Phone, MapPin, Bell } from 'lucide-react'

const ContactSection = () => {
	return (
		<section
			id='contact'
			className='relative overflow-hidden bg-gradient-to-r 
			from-burgundy-600 to-violet-600 rounded-3xl py-10 px-4 md:px-10 text-white
			mb-8 mx-4 my-20 scroll-mt-16 md:scroll-mt-24'
		>
			<div className='absolute -top-24 -right-24 w-72 h-72 bg-white/10 rounded-full blur-3xl' />
			<div className='absolute -bottom-24 -left-24 w-72 h-72 bg-white/10 rounded-full blur-3xl' />

			<div className='relative z-10 max-w-6xl mx-auto'>
				{/* Header */}
				<div className='text-center mb-10'>
					<h2 className='text-3xl md:text-4xl font-bold mb-2'>
						Stay <span className='text-white/90'>Connected</span>
					</h2>
					<p className='text-white/80 max-w-2xl mx-auto'>
						We&apos;re building something special. Newsletter subscriptions coming soon!
					</p>
				</div>

				{/* Coming Soon Notice */}
				<div className='flex flex-col items-center justify-center gap-4 mb-10'>
					<div className='flex items-center gap-3 px-6 py-4 bg-white/10 rounded-2xl backdrop-blur-sm'>
						<Bell className='w-5 h-5 text-white/80' />
						<span className='text-white/90 font-medium'>
							Newsletter feature coming soon
						</span>
					</div>
				</div>

				{/* Contact info */}
				<div className='grid md:grid-cols-3 gap-6 text-white'>
					<div className='flex items-start gap-4'>
						<div className='p-3 bg-white/20 rounded-lg'>
							<Mail className='w-5 h-5 text-white' />
						</div>
						<div>
							<h4 className='font-semibold'>Email</h4>
							<p className='text-sm'>hello@bookverse.com</p>
						</div>
					</div>

					<div className='flex items-start gap-4'>
						<div className='p-3 bg-white/20 rounded-lg'>
							<Phone className='w-5 h-5 text-white' />
						</div>
						<div>
							<h4 className='font-semibold'>Phone</h4>
							<p className='text-sm'>+1 (555) 123-4567</p>
						</div>
					</div>

					<div className='flex items-start gap-4'>
						<div className='p-3 bg-white/20 rounded-lg'>
							<MapPin className='w-5 h-5 text-white' />
						</div>
						<div>
							<h4 className='font-semibold'>Location</h4>
							<p className='text-sm'>New York, USA</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default ContactSection
