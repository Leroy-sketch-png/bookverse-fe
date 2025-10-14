'use client'

import { useState } from 'react'

const categories = [
	'All',
	'Fiction',
	'Science',
	'Business',
	'History',
	'Biography',
	'Technology',
]

const CategoryTabs = () => {
	const [activeCategory, setActiveCategory] = useState('All')

	return (
		<div className='relative'>
			<div className='absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-white to-transparent z-10' />
			<div className='absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-white to-transparent z-10' />

			<div className='flex md:gap-2 gap-1 overflow-x-auto scrollbar-hide py-3 px-4'>
				{categories.map(category => (
					<button
						key={category}
						onClick={() => setActiveCategory(category)}
						className={`
              relative px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-400 
              whitespace-nowrap border backdrop-blur-sm hover:scale-101 hover:shadow-sm
              group overflow-hidden min-w-max
              ${
								activeCategory === category
									? 'bg-gradient-to-r from-indigo-500 via-purple-500 to-indigo-600 text-white border-transparent shadow-sm scale-101'
									: 'bg-white/80 text-gray-600 border-gray-100 hover:border-indigo-100 hover:bg-indigo-50/80 hover:text-indigo-700'
							}
            `}
					>
						<div className='absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700' />

						{activeCategory === category && (
							<div className='absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-white rounded-full' />
						)}

						<span className='relative z-10 flex items-center gap-1'>
							{category}
							{activeCategory === category && (
								<svg
									className='w-3 h-3'
									fill='currentColor'
									viewBox='0 0 20 20'
								>
									<path
										fillRule='evenodd'
										d='M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z'
										clipRule='evenodd'
									/>
								</svg>
							)}
						</span>
					</button>
				))}
			</div>
		</div>
	)
}

export default CategoryTabs
