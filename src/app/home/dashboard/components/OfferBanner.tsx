'use client'

import Image from 'next/image'

const OfferBanner = () => (
	<div className='relative flex items-center justify-between bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-6 shadow-lg overflow-hidden'>
		<div className='absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2' />
		<div className='absolute bottom-0 right-0 w-24 h-24 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3' />

		<div className='relative z-10 flex-1'>
			<div className='inline-flex items-center px-3 py-1 bg-white/20 rounded-full mb-3'>
				<span className='w-2 h-2 bg-yellow-400 rounded-full mr-2 animate-pulse' />
				<p className='font-semibold text-white text-sm'>Limited Time Offer</p>
			</div>

			<h3 className='font-bold text-2xl text-white mb-2'>25% OFF</h3>

			<p className='text-white/90 mb-4 max-w-md'>
				Discover your next favorite book! Special discount for new readers at
				BookVerse
			</p>

			<button className='group inline-flex items-center gap-2 bg-white text-indigo-600 hover:bg-gray-100 font-semibold px-6 py-3 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:scale-105'>
				<span>Explore Books</span>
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

		<div className='relative z-10 ml-6'>
			<div className='relative'>
				<Image
					src='/images/stack-of-books.png'
					alt='Book Collection'
					width={120}
					height={160}
					className='w-30 h-30 object-cover rounded-lg 
					shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-300'
				/>
				<div className='absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full shadow-lg'>
					-25%
				</div>
			</div>
		</div>
	</div>
)

export default OfferBanner
