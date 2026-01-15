'use client'

import { useState, FormEvent } from 'react'
import { Mail, Phone, MapPin, Check, Loader2 } from 'lucide-react'
import { toast } from 'react-toastify'

const ContactSection = () => {
	const [email, setEmail] = useState('')
	const [isSubmitting, setIsSubmitting] = useState(false)
	const [isSubscribed, setIsSubscribed] = useState(false)

	const handleSubscribe = async (e: FormEvent) => {
		e.preventDefault()
		
		// Validate email format
		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
		if (!emailRegex.test(email)) {
			toast.error('Please enter a valid email address')
			return
		}

		setIsSubmitting(true)
		
		// Simulate API call (replace with real endpoint when available)
		// POST /api/newsletter/subscribe { email }
		await new Promise(resolve => setTimeout(resolve, 800))
		
		setIsSubmitting(false)
		setIsSubscribed(true)
		toast.success('🎉 Welcome to BookVerse! Check your inbox for a confirmation.')
		setEmail('')
	}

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
						Stay <span className='text-white/90'>Connected</span>
					</h2>
					<p className='text-white/80 max-w-2xl mx-auto'>
						Get weekly book recommendations, exclusive deals, and early access to new features.
					</p>
				</div>

				{/* Newsletter Form */}
				<div className='flex flex-col items-center justify-center gap-4 mb-10'>
					{isSubscribed ? (
						<div className='flex items-center gap-3 px-6 py-4 bg-white/20 rounded backdrop-blur-sm'>
							<Check className='w-5 h-5 text-green-300' />
							<span className='text-white font-medium'>
								You&apos;re subscribed! Check your email.
							</span>
						</div>
					) : (
						<form onSubmit={handleSubscribe} className='flex flex-col sm:flex-row gap-3 w-full max-w-md'>
							<input
								type='email'
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								placeholder='Enter your email'
								className='flex-1 px-4 py-3 rounded bg-white/10 border border-white/20 
								text-white placeholder:text-white/50 focus:outline-none focus:border-white/50
								transition-colors'
								disabled={isSubmitting}
								required
							/>
							<button
								type='submit'
								disabled={isSubmitting}
								className='px-6 py-3 bg-white text-burgundy font-semibold rounded 
								hover:bg-white/90 transition-colors disabled:opacity-70 flex items-center justify-center gap-2'
							>
								{isSubmitting ? (
									<>
										<Loader2 className='w-4 h-4 animate-spin' />
										<span>Subscribing...</span>
									</>
								) : (
									'Subscribe'
								)}
							</button>
						</form>
					)}
					<p className='text-white/60 text-sm'>No spam, unsubscribe anytime.</p>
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
