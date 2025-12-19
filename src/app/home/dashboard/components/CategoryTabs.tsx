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
		<div className='w-full overflow-x-auto scrollbar-hide'>
			<div className='flex items-center gap-2 py-2'>
				{categories.map(category => {
					const isActive = activeCategory === category

					return (
						<button
							key={category}
							onClick={() => setActiveCategory(category)}
							className={`
                px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap
                border transition
                ${
									isActive
										? 'bg-indigo-600 text-white border-indigo-600'
										: 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
								}
              `}
						>
							{category}
						</button>
					)
				})}
			</div>
		</div>
	)
}

export default CategoryTabs
