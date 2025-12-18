'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

const ContactSection = () => {
	const [loading, setLoading] = useState(false)

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		setLoading(true)
		await new Promise(r => setTimeout(r, 1200))
		setLoading(false)
	}

	return (
		<section id='contact' className='py-20 px-4 md:px-6'>
			<div className='max-w-6xl mx-auto'>
				{/* Header */}
				<div className='text-center mb-14'>
					<h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-3'>
						Get in <span className='text-indigo-600'>Touch</span>
					</h2>
					<p className='text-gray-600 max-w-2xl mx-auto'>
						Have a question or feedback? We’d love to hear from you.
					</p>
				</div>

				<div className='grid md:grid-cols-2 gap-10'>
					{/* Contact info */}
					<div className='space-y-6'>
						<div className='flex items-start gap-4'>
							<div className='p-3 bg-indigo-100 rounded-lg'>
								<Mail className='w-5 h-5 text-indigo-600' />
							</div>
							<div>
								<h4 className='font-semibold text-gray-900'>Email</h4>
								<p className='text-gray-600'>hello@bookverse.com</p>
							</div>
						</div>

						<div className='flex items-start gap-4'>
							<div className='p-3 bg-indigo-100 rounded-lg'>
								<Phone className='w-5 h-5 text-indigo-600' />
							</div>
							<div>
								<h4 className='font-semibold text-gray-900'>Phone</h4>
								<p className='text-gray-600'>+1 (555) 123-4567</p>
							</div>
						</div>

						<div className='flex items-start gap-4'>
							<div className='p-3 bg-indigo-100 rounded-lg'>
								<MapPin className='w-5 h-5 text-indigo-600' />
							</div>
							<div>
								<h4 className='font-semibold text-gray-900'>Location</h4>
								<p className='text-gray-600'>New York, USA</p>
							</div>
						</div>
					</div>

					{/* Form */}
					<form
						onSubmit={handleSubmit}
						className='bg-white rounded-xl border p-6 space-y-5'
					>
						<Input placeholder='Your name' required />
						<Input placeholder='Email address' type='email' required />
						<Textarea placeholder='Your message' rows={4} required />

						<Button
							type='submit'
							disabled={loading}
							className='w-full bg-indigo-600 hover:bg-indigo-700'
						>
							{loading ? (
								'Sending...'
							) : (
								<>
									<Send className='w-4 h-4 mr-2' />
									Send Message
								</>
							)}
						</Button>
					</form>
				</div>
			</div>
		</section>
	)
}

export default ContactSection
