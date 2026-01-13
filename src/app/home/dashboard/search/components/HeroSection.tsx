'use client'

import Link from 'next/link'
import { Search, BookOpen } from 'lucide-react'
import Image from 'next/image'

const HeroSection = () => {
	return (
		<section
			className='relative overflow-hidden rounded-3xl bg-gradient-to-r 
		from-green-500 via-teal-500 to-blue-500 px-6 py-10 md:px-10 md:py-14 text-white
		md:mt-0 mt-4'
		>
			{/* Background decoration */}
			<div className='absolute -top-16 -right-16 w-64 h-64 bg-white/10 rounded-full blur-3xl' />
			<div className='absolute -bottom-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl' />

			<div className='relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center'>
				{/* LEFT */}
				<div className='max-w-xl'>
					{/* Icon */}
					<div className='flex items-center gap-2 mb-3'>
						<Search className='w-6 h-6 text-yellow-200' />
						<span className='uppercase text-sm tracking-wider text-yellow-100'>
							Find your book
						</span>
					</div>

					{/* Title */}
					<h1 className='text-3xl md:text-4xl font-bold leading-tight'>
						Search and discover
						<br />
						<span className='bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 to-white'>
							books you&apos;ll love
						</span>
					</h1>

					{/* Description */}
					<p className='mt-4 text-white/90'>
						Explore millions of books across genres. Search by title, author, or
						category, and find your next favorite read in seconds.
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

						<button
							className='inline-flex items-center gap-2 rounded-xl 
	border border-white/30 px-5 py-2.5 font-semibold 
	hover:bg-white/10 transition cursor-pointer'
							onClick={() => {
								const section = document.getElementById('intro-section')
								if (section) {
									const yOffset = -80 // khoảng trống trên cùng, tùy header cao bao nhiêu
									const y =
										section.getBoundingClientRect().top +
										window.pageYOffset +
										yOffset
									window.scrollTo({ top: y, behavior: 'smooth' })
								}
							}}
						>
							Search now
						</button>
					</div>
				</div>

				{/* RIGHT */}
				<div className='hidden md:flex justify-end relative'>
					{/* Glow */}
					<div className='absolute inset-0 bg-white/20 blur-3xl rounded-full scale-110' />

					{/* Book stack - fan out */}
					<div className='relative flex items-end gap-6'>
						{[
							'/images/books/it/clean-code.jpg',
							'/images/books/non-fiction/black-swan.png',
							'/images/books/science/brief-history.png',
						].map((src, i) => (
							<div
								key={i}
								className={`relative w-28 h-40 rounded-xl overflow-hidden shadow-2xl transform
								${i === 0 ? '-rotate-6 -translate-y-2' : ''}
								${i === 1 ? 'translate-y-0 z-10' : ''}
								${i === 2 ? 'rotate-6 -translate-y-2' : ''}`}
							>
								<Image
									src={src}
									alt='Book preview'
									fill
									sizes='112px'
									className='select-none'
								/>
							</div>
						))}

						{/* Floating search icon */}
						<div className='absolute -top-6 -right-6 bg-yellow-400 text-white p-3 rounded-full shadow-lg'>
							<Search className='w-5 h-5 fill-white' />
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default HeroSection
