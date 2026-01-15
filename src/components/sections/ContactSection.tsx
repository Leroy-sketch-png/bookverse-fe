'use client'

import { Mail } from 'lucide-react'

/**
 * P5 #124: Removed fake phone (555 prefix) and placeholder location.
 * Real companies have real contact info or none at all.
 * Email is kept as it's functional. Add phone/location when real info exists.
 */
const ContactSection = () => {
	return (
		<section
			id='contact'
			className='relative overflow-hidden bg-gradient-to-r 
			from-burgundy to-forest rounded py-10 px-4 md:px-10 text-white
			mb-8 mx-4 my-20 scroll-mt-16 md:scroll-mt-24'
		>
			<div className='absolute -top-24 -right-24 w-72 h-72 bg-white/10 rounded-full blur-3xl' />
			<div className='absolute -bottom-24 -left-24 w-72 h-72 bg-white/10 rounded-full blur-3xl' />

			<div className='relative z-10 max-w-6xl mx-auto'>
				{/* Header */}
				<div className='text-center mb-10'>
					<h2 className='text-3xl md:text-4xl font-bold mb-2'>
						Get in <span className='text-white/90'>Touch</span>
					</h2>
					<p className='text-white/80 max-w-2xl mx-auto'>
						Have questions? We&apos;d love to hear from you. Reach out and we&apos;ll respond as soon as we can.
					</p>
				</div>

				{/* Contact info - P5 #124: Only show verified contact methods */}
				<div className='flex justify-center'>
					<div className='flex items-start gap-4'>
						<div className='p-3 bg-white/20 rounded-lg'>
							<Mail className='w-5 h-5 text-white' />
						</div>
						<div>
							<h4 className='font-semibold'>Email Us</h4>
							<a 
								href='mailto:hello@bookverse.com' 
								className='text-sm hover:text-white/80 transition-colors'
							>
								hello@bookverse.com
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default ContactSection
