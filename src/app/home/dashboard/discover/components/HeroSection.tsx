'use client'

import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const HeroSection = () => {
	return (
		<section
			className='relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 
        via-purple-600 to-pink-500 text-white'
		>
			{/* Background decoration */}
			<div className='absolute inset-0 bg-black/10' />
			<div className='absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/10 blur-3xl' />
			<div className='absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-black/10 blur-3xl' />

			{/* Content */}
			<div
				className='relative z-10 grid grid-cols-1 items-center gap-8 px-6 py-12 
            md:grid-cols-2 md:px-10 md:py-16'
			>
				{/* Text */}
				<div>
					<h1 className='text-3xl font-bold leading-tight md:text-4xl'>
						Discover books worth your time
					</h1>
					<p className='mt-4 max-w-md text-white/90'>
						Trending titles, popular categories, and hidden gems waiting
						for you.
					</p>

					<div className='mt-6'>
						<a
							href='#trending'
							className='inline-flex items-center gap-2 rounded-full 
		bg-white px-6 py-3 text-sm font-semibold 
		text-gray-900 transition hover:bg-gray-100'
						>
							Explore trending
							<ArrowRight size={16} />
						</a>
					</div>
				</div>

				{/* Visual */}
				<div className='md:flex hidden justify-center md:justify-end'>
					<div className='relative flex gap-4'>
						<div
							className='relative h-48 w-32 rotate-[-6deg] overflow-hidden 
                        rounded-xl shadow-xl'
						>
							<Image
								src='/images/books/it/design-pattern.jpg'
								alt='Book cover'
								fill
								sizes='128px'
								priority
								className='select-none'
							/>
						</div>

						{/* Book cover 2 (main) */}
						<div
							className='relative z-10 h-56 w-36 overflow-hidden rounded-xl 
                        bg-white shadow-2xl'
						>
							<Image
								src='/images/books/it/pragmatic-programmer.jpg'
								alt='Book cover'
								fill
								sizes='144px'
								className='select-none'
								priority
							/>
						</div>

						{/* Book cover 3 */}
						<div
							className='relative h-48 w-32 rotate-[6deg] overflow-hidden rounded-xl 
                        bg-white shadow-xl'
						>
							<Image
								src='/images/books/it/refactoring.jpg'
								alt='Book cover'
								fill
								sizes='128px'
								priority
								className='select-none'
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default HeroSection
