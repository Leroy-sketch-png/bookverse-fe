'use client'

import Link from 'next/link'
import { Heart, BookOpen } from 'lucide-react'
import Image from 'next/image'

const HeroSections = () => {
	return (
		<section className='relative overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 px-6 py-10 md:px-10 md:py-14 text-white'>
			{/* Background decoration */}
			<div className='absolute -top-16 -right-16 w-64 h-64 bg-white/10 rounded-full blur-3xl' />
			<div className='absolute -bottom-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl' />

			<div className='relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center'>
				{/* LEFT */}
				<div className='max-w-xl'>
					{/* Icon */}
					<div className='flex items-center gap-2 mb-3'>
						<Heart className='w-6 h-6 text-pink-200' />
						<span className='uppercase text-sm tracking-wider text-pink-100'>
							Your Wishlist
						</span>
					</div>

					{/* Title */}
					<h1 className='text-3xl md:text-4xl font-bold leading-tight'>
						Books you love,
						<br />
						<span className='bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 to-white'>
							save now, buy later
						</span>
					</h1>

					{/* Description */}
					<p className='mt-4 text-white/90'>
						Keep track of the books you’re interested in. Come back anytime and
						turn your wishlist into your next great buying.
					</p>

					{/* Actions */}
					<div className='mt-6 flex flex-wrap gap-3'>
						<Link
							href='/home/dashboard/discover'
							className='inline-flex items-center gap-2 rounded-xl bg-white text-slate-900 px-5 py-2.5 font-semibold hover:bg-slate-100 transition'
						>
							<BookOpen size={18} />
							Discover books
						</Link>

						<Link
							href='/home/dashboard/discover#trending'
							className='inline-flex items-center gap-2 rounded-xl border border-white/30 px-5 py-2.5 font-semibold hover:bg-white/10 transition'
						>
							View trending
						</Link>
					</div>
				</div>

				{/* RIGHT */}
				<div className='hidden md:flex justify-end relative'>
					{/* Glow */}
					<div className='absolute inset-0 bg-white/20 blur-3xl rounded-full scale-110' />

					{/* Book stack */}
					<div className='relative flex items-end gap-4'>
						{[
							'/images/books/it/clean-code.jpg',
							'/images/books/non-fiction/black-swan.png',
							'/images/books/science/brief-history.png',
						].map((src, i) => (
							<div
								key={i}
								className={`relative w-28 h-40 rounded-xl overflow-hidden shadow-xl
								${i === 1 ? 'translate-y-[-12px]' : ''}
								${i === 2 ? 'translate-y-[-24px]' : ''}`}
							>
								<Image
									src={src}
									alt='Wishlist book'
									fill
									className='object-cover'
								/>
							</div>
						))}

						{/* Floating heart */}
						<div className='absolute -top-6 -right-6 bg-pink-500 text-white p-3 rounded-full shadow-lg'>
							<Heart className='w-5 h-5 fill-white' />
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default HeroSections
