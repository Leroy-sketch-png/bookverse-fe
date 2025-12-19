'use client'

import Image from 'next/image'

const OfferBanner = () => (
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
						Limited time offer
					</span>
				</div>

				<h3 className='text-3xl font-extrabold text-white leading-tight mb-2'>
					Save <span className='text-yellow-300'>25%</span> on Your Next Read
				</h3>

				<p className='text-white/90 max-w-lg mb-6'>
					Discover hand-picked books you’ll love. Enjoy an exclusive discount
					crafted just for BookVerse readers.
				</p>

				<button
					className='
            group inline-flex items-center gap-2
            bg-white text-indigo-600
            font-semibold px-6 py-3 rounded-xl
            shadow-lg hover:shadow-2xl
            hover:scale-[1.03]
            transition-all
          '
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

			{/* Right image */}
			<div className='relative'>
				<div className='absolute inset-0 bg-white/20 rounded-2xl blur-xl scale-110' />

				<div className='relative'>
					<Image
						src='/images/stack-of-books.png'
						alt='Book collection'
						width={140}
						height={180}
						className='
              object-contain
              drop-shadow-2xl
              rotate-3 hover:rotate-0
              transition-transform duration-300
            '
					/>

					<div className='absolute -top-3 -right-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg'>
						−25%
					</div>
				</div>
			</div>
		</div>
	</div>
)

export default OfferBanner
