'use client'

import Image from 'next/image'
import { ArrowRight, Layers } from 'lucide-react'

interface CategoryHeroSectionProps {
	title: string
	description?: string
}

const CategoryHeroSection = ({
	title,
	description = 'Explore popular books and top titles in this category.',
}: CategoryHeroSectionProps) => {
	return (
		<section
			className='relative overflow-hidden rounded-2xl 
      bg-gradient-to-br from-emerald-600 via-teal-600 to-cyan-500 text-white'
		>
			<div className='absolute inset-0 bg-black/10' />
			<div className='absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/10 blur-3xl' />
			<div className='absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-black/10 blur-3xl' />

			<div
				className='relative z-10 grid grid-cols-1 items-center gap-8 
        px-6 py-12 md:grid-cols-2 md:px-10 md:py-16'
			>
				<div>
					<div
						className='mb-3 inline-flex items-center gap-2 
            rounded-full bg-white/15 px-4 py-1 text-sm font-medium'
					>
						<Layers size={14} />
						Category
					</div>

					<h1 className='text-3xl font-bold leading-tight md:text-4xl'>
						{title}
					</h1>

					<p className='mt-4 max-w-md text-white/90'>{description}</p>

					<div className='mt-6'>
						<a
							href='/home/dashboard/search'
							className='inline-flex items-center gap-2 rounded-full 
              bg-white px-6 py-3 text-sm font-semibold 
              text-gray-900 transition hover:bg-gray-100'
						>
							Browse books
							<ArrowRight size={16} />
						</a>
					</div>
				</div>

				{/* Visual */}
				<div className='hidden md:flex justify-center md:justify-end'>
					<div className='relative flex gap-4'>
						<div className='relative h-48 w-32 rotate-[-6deg] overflow-hidden rounded-xl shadow-xl'>
							<Image
								src='/images/books/it/clean-code.jpg'
								alt='Book cover'
								fill
								sizes='128px'
								className='select-none'
								priority
							/>
						</div>

						<div className='relative z-10 h-56 w-36 overflow-hidden rounded-xl bg-white shadow-2xl'>
							<Image
								src='/images/books/science/behave.png'
								alt='Book cover'
								fill
								sizes='144px'
								className='select-none'
								priority
							/>
						</div>

						<div className='relative h-48 w-32 rotate-[6deg] overflow-hidden rounded-xl shadow-xl'>
							<Image
								src='/images/books/it/refactoring.jpg'
								alt='Book cover'
								fill
								sizes='128px'
								className='select-none'
								priority
							/>
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

export default CategoryHeroSection
