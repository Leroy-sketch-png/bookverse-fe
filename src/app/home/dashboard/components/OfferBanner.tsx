'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'

// Banner configuration - can be driven by API/CMS in future
const BANNER_CONFIG = {
	// Badge settings
	badge: {
		text: process.env.NEXT_PUBLIC_BANNER_BADGE || 'Featured collection',
		show: true,
	},
	// Main content
	title: process.env.NEXT_PUBLIC_BANNER_TITLE || 'Discover Your Next',
	titleHighlight: process.env.NEXT_PUBLIC_BANNER_HIGHLIGHT || 'Favorite',
	titleSuffix: 'Book',
	description:
		process.env.NEXT_PUBLIC_BANNER_DESCRIPTION ||
		"Great books you'll love. Browse our featured collections crafted just for BookVerse readers.",
	// CTA
	ctaText: process.env.NEXT_PUBLIC_BANNER_CTA || 'Explore Books',
	ctaLink: process.env.NEXT_PUBLIC_BANNER_CTA_LINK || '/home/dashboard/discover',
	// Discount badge
	discount: {
		text: process.env.NEXT_PUBLIC_BANNER_DISCOUNT || '−25%',
		show: process.env.NEXT_PUBLIC_BANNER_DISCOUNT_SHOW !== 'false', // Default true
	},
	// Featured books (could be fetched from API) - scaled up for visual balance
	books: [
		{
			src: '/images/books/it/clean-coder.jpg',
			alt: 'Clean Code',
			position: 'left-0 top-4 rotate-[-12deg] opacity-90',
			size: { width: 140, height: 200 },
			zIndex: '',
		},
		{
			src: '/images/books/it/pragmatic-programmer.jpg',
			alt: 'Pragmatic Programmer',
			position: 'left-20 top-0 rotate-[-2deg]',
			size: { width: 150, height: 210 },
			zIndex: 'z-10',
		},
		{
			src: '/images/books/it/refactoring.jpg',
			alt: 'Refactoring',
			position: 'left-40 top-6 rotate-[10deg]',
			size: { width: 140, height: 200 },
			zIndex: '',
		},
	],
}

const OfferBanner = () => {
	const router = useRouter()
	const config = BANNER_CONFIG

	return (
		<div
			className='
      relative overflow-hidden rounded-3xl
      bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-600
      p-8 mt-8
    '
		>
			{/* Soft glow */}
			<div className='absolute -top-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl' />
			<div className='absolute -bottom-20 -right-20 w-72 h-72 bg-black/10 rounded-full blur-3xl' />

			<div className='relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center'>
				{/* Left content */}
				<div>
					{config.badge.show && (
						<div className='inline-flex items-center gap-2 px-3 py-1.5 bg-white/15 backdrop-blur rounded-full mb-4'>
							<span className='w-2 h-2 bg-yellow-400 rounded-full animate-pulse' />
							<span className='text-sm font-semibold text-white tracking-wide'>
								{config.badge.text}
							</span>
						</div>
					)}

					<h3 className='text-3xl font-extrabold text-white leading-tight mb-2'>
						{config.title}{' '}
						<span className='text-yellow-300'>{config.titleHighlight}</span>{' '}
						{config.titleSuffix}
					</h3>

					<p className='text-white/90 max-w-lg mb-6'>{config.description}</p>

					<button
						className='
            group inline-flex items-center gap-2
            bg-white text-indigo-600
            font-semibold px-6 py-3 rounded-xl
            shadow-lg hover:shadow-2xl
            hover:scale-[1.03]
            transition-all cursor-pointer
          '
						onClick={() => router.push(config.ctaLink)}
					>
						{config.ctaText}
						<svg
							className='w-4 h-4 group-hover:translate-x-1 transition-transform'
							fill='none'
							stroke='currentColor'
							viewBox='0 0 24 24'
						>
							<path
								strokeLinecap='round'
								strokeLinejoin='round'
								strokeWidth={2}
								d='M13 7l5 5m0 0l-5 5m5-5H6'
							/>
						</svg>
					</button>
				</div>

				{/* Right books stack - scaled up for better visual balance */}
				<div className='relative w-full h-[220px] flex-shrink-0 md:block hidden'>
					{/* Glow */}
					<div className='absolute inset-0 bg-white/20 rounded-2xl blur-xl scale-110' />

					{config.books.map((book, index) => (
						<div
							key={index}
							className={`absolute ${book.position} ${book.zIndex}`}
						>
							<Image
								src={book.src}
								alt={book.alt}
								width={book.size.width}
								height={book.size.height}
								className='rounded-lg shadow-lg'
							/>
						</div>
					))}

					{/* Discount badge */}
					{config.discount.show && (
						<div
							className='absolute -top-1 right-11 bg-red-500 text-white 
				text-xs font-bold px-3 py-1 rounded-full shadow-lg z-10'
						>
							{config.discount.text}
						</div>
					)}
				</div>
			</div>
		</div>
	)
}

export default OfferBanner
