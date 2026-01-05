'use client'

import { Book } from '@/lib/@types'
import Image from 'next/image'

interface HeroSectionProps {
	title: string
	description: string
	books: Book[]
	bookCount: number
}

const HeroSection = ({
	title,
	description,
	books,
	bookCount,
}: HeroSectionProps) => {
	return (
		<section
			className='relative overflow-hidden rounded-3xl
bg-gradient-to-br from-indigo-100/60 via-white to-sky-100/60
px-6 py-14 md:px-12'
		>
			<div className='mx-auto grid max-w-6xl grid-cols-1 md:grid-cols-2 gap-12 items-center'>
				{/* TEXT */}
				<div>
					<h1 className='text-3xl md:text-4xl font-bold tracking-tight text-slate-900'>
						{title}
					</h1>

					<p className='mt-4 text-slate-600 max-w-xl leading-relaxed'>
						{description}
					</p>

					<div className='mt-6 flex items-center gap-4'>
						<button
							className='rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold
						 text-white hover:bg-indigo-700 transition'
						>
							Add to Wishlist
						</button>

						<span className='text-sm text-slate-500'>{bookCount} books</span>
					</div>
				</div>

				<div className='flex justify-center md:justify-end gap-4'>
					{books.slice(0, 3).map((book, idx) => (
						<div
							key={idx}
							className={`relative h-48 w-32 overflow-hidden
								${idx === 1 ? 'translate-y-6' : ''}
								${idx === 2 ? '-translate-y-6' : ''}
							`}
						>
							<Image
								src={book.coverImageUrl}
								alt={title}
								fill
								className='object-cover'
							/>
						</div>
					))}
				</div>
			</div>
		</section>
	)
}

export default HeroSection
