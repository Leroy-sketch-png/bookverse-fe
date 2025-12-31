'use client'

import { Input } from '@/components/ui/input'
import { Send, Mail, Phone, MapPin } from 'lucide-react'
import { useState } from 'react'

const ContactSection = () => {
	const [email, setEmail] = useState('')
	const [loading, setLoading] = useState(false)
	const [submitted, setSubmitted] = useState(false)

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		if (!email) return
		setLoading(true)

		// Giả lập API call
		await new Promise(r => setTimeout(r, 1200))

		setLoading(false)
		setSubmitted(true)
		setEmail('')
	}

	return (
		<section
			id='contact'
			className='relative overflow-hidden bg-gradient-to-r 
			from-indigo-600 to-violet-600 rounded-3xl py-10 px-4 md:px-10 text-white
			mb-8 mx-4 my-20 scroll-mt-16 md:scroll-mt-24'
		>
			<div className='absolute -top-24 -right-24 w-72 h-72 bg-white/10 rounded-full blur-3xl' />
			<div className='absolute -bottom-24 -left-24 w-72 h-72 bg-white/10 rounded-full blur-3xl' />

			<div className='relative z-10 max-w-6xl mx-auto'>
				{/* Header */}
				<div className='text-center mb-10'>
					<h2 className='text-3xl md:text-4xl font-bold mb-2'>
						Subscribe to <span className='text-white/90'>Our Newsletter</span>
					</h2>
					<p className='text-white/80 max-w-2xl mx-auto'>
						Stay updated with new books, exclusive offers, and curated
						recommendations directly in your inbox.
					</p>
				</div>

				{/* Form */}
				<div className='flex flex-col md:flex-row md:items-center md:justify-center gap-6 mb-10'>
					<form
						onSubmit={handleSubmit}
						className='w-full md:w-auto flex flex-col sm:flex-row gap-3 justify-center'
					>
						<Input
							type='email'
							required
							value={email}
							onChange={e => setEmail(e.target.value)}
							placeholder='Enter your email'
							disabled={loading || submitted}
							className='w-full sm:w-72 rounded-2xl text-black 
							placeholder:text-gray-400'
						/>

						<button
							type='submit'
							disabled={loading || submitted}
							className='px-6 py-3 rounded-xl bg-white text-indigo-600 font-semibold hover:bg-indigo-50 transition shadow-md flex items-center justify-center gap-2'
						>
							{loading
								? 'Subscribing...'
								: submitted
									? 'Subscribed!'
									: 'Subscribe'}
							{!loading && <Send className='w-4 h-4' />}
						</button>
					</form>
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
