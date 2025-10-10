'use client'

import Image from 'next/image'

const OfferBanner = () => (
	<div className='flex items-center justify-between bg-blue-100 rounded-xl p-4'>
		<div>
			<p className='font-semibold text-blue-800'>Special Offer</p>
			<p className='text-sm text-gray-600'>Discount 25% for new readers!</p>
			<button className='mt-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-1 rounded-lg text-sm'>
				Order Now
			</button>
		</div>
		<Image
			src='/images/logo.png'
			alt='Book Offer'
			width={96}
			height={128}
			className='w-24 h-32 object-cover rounded-md shadow-sm'
		/>
	</div>
)

export default OfferBanner
