'use client'

import { Filter, X } from 'lucide-react'
import { Category } from '@/lib/@types'

type Props = {
	categories: Category[]
	selectedCategory?: number
	onSelectCategory: (id?: number) => void
	show: boolean
	onClose: () => void
}

export default function FilterSidebar({
	categories,
	selectedCategory,
	onSelectCategory,
	show,
	onClose,
}: Props) {
	return (
		<aside
			className={`bg-white/90 backdrop-blur-md rounded-2xl shadow-lg p-5
				border border-gray-100 z-30
				transition-all duration-300
				md:sticky md:top-20 h-fit
				${show ? 'block' : 'hidden lg:block'}
			`}
		>
			{/* Header */}
			<div className='flex items-center justify-between mb-6'>
				<h2 className='text-lg font-semibold flex items-center gap-2 text-gray-900'>
					<Filter className='w-4 h-4 text-indigo-600' />
					Categories
				</h2>

				<button
					className='lg:hidden text-sm text-indigo-600 font-semibold hover:underline'
					onClick={onClose}
				>
					Close
				</button>
			</div>

			{/* Category list */}
			<div className='flex flex-wrap gap-2'>
				{/* ALL */}
				<button
					onClick={() => onSelectCategory(undefined)}
					className={`px-3 py-1.5 rounded-full text-sm font-medium transition
						${
							selectedCategory === undefined
								? 'bg-indigo-600 text-white'
								: 'bg-gray-100 text-gray-700 hover:bg-gray-200'
						}
					`}
				>
					All
				</button>

				{/* API categories */}
				{categories.map(cat => {
					const active = selectedCategory === cat.id

					return (
						<button
							key={cat.id}
							onClick={() => onSelectCategory(cat.id)}
							className={`px-3 py-1.5 rounded-full text-sm font-medium transition
								${
									active
										? 'bg-indigo-600 text-white'
										: 'bg-gray-100 text-gray-700 hover:bg-gray-200'
								}
							`}
						>
							{cat.name}
						</button>
					)
				})}
			</div>
		</aside>
	)
}
