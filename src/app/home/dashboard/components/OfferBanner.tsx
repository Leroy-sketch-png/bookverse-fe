'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'

const OfferBanner = () => {
	const router = useRouter()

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

			<div className='relative z-10 flex flex-col md:flex-row items-center justify-between gap-8'>
				{/* Left content */}
				<div className='flex-1'>
					<div className='inline-flex items-center gap-2 px-3 py-1.5 bg-white/15 backdrop-blur rounded-full mb-4'>
						<span className='w-2 h-2 bg-yellow-400 rounded-full animate-pulse' />
						<span className='text-sm font-semibold text-white tracking-wide'>
							Featured collection
						</span>
					</div>

					<h3 className='text-3xl font-extrabold text-white leading-tight mb-2'>
						Discover Your Next <span className='text-yellow-300'>Favorite</span> Book
					</h3>

					<p className='text-white/90 max-w-lg mb-6'>
						Hand-picked books you&apos;ll love. Browse our curated collections
						crafted just for BookVerse readers.
					</p>

					<button
						className='
            group inline-flex items-center gap-2
            bg-white text-indigo-600
            font-semibold px-6 py-3 rounded-xl
            shadow-lg hover:shadow-2xl
            hover:scale-[1.03]
            transition-all cursor-pointer
          '
						onClick={() => router.push('/home/dashboard/discover')}
					>
						Explore Books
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

				{/* Right books stack */}
				<div className='relative w-[260px] h-[200px] flex-shrink-0 md:block hidden'>
					{/* Glow */}
					<div className='absolute inset-0 bg-white/20 rounded-2xl blur-xl scale-110' />

					{/* Book 1 (back) */}
					<div className='absolute left-0 top-6 rotate-[-12deg] opacity-90'>
						<Image
							src='/images/books/it/clean-coder.jpg'
							alt='Clean Code'
							width={120}
							height={170}
							className='rounded-lg shadow-lg'
						/>
					</div>

					{/* Book 2 (middle) */}
					<div className='absolute left-16 top-2 rotate-[-2deg] z-10'>
						<Image
							src='/images/books/it/pragmatic-programmer.jpg'
							alt='Pragmatic Programmer'
							width={130}
							height={180}
							className='rounded-lg shadow-xl'
						/>
					</div>

					<div className='absolute left-32 top-10 rotate-[10deg]'>
						<Image
							src='/images/books/it/refactoring.jpg'
							alt='Refactoring'
							width={120}
							height={170}
							className='rounded-lg shadow-lg'
						/>
					</div>

					{/* Discount badge */}
					<div
						className='absolute -top-1 right-11 bg-red-500 text-white 
				text-xs font-bold px-3 py-1 rounded-full shadow-lg z-10'
					>
						−25%
					</div>
				</div>
			</div>
		</div>
	)
}

export default OfferBanner
