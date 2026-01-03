'use client'

import React, { useState } from 'react'
import { Category } from '@/lib/@types'
import { useCategories } from '@/hooks/use-get-categories'

interface CategoryTabsProps {
	setSelectedCatrgory: (categoryId?: number) => void
}

const CategoryTabs: React.FC<CategoryTabsProps> = ({ setSelectedCatrgory }) => {
	const { categories, loading } = useCategories()
	const [activeId, setActiveId] = useState<number | 'all'>('all')

	if (loading) {
		return (
			<div className='flex items-center gap-2 py-2'>
				{Array.from({ length: 5 }).map((_, i) => (
					<div
						key={i}
						className='h-9 w-24 rounded-full bg-slate-200 animate-pulse'
					/>
				))}
			</div>
		)
	}

	return (
		<div className='w-full overflow-x-auto scrollbar-hide'>
			<div className='flex items-center gap-2 py-2'>
				{/* All */}
				<button
					onClick={() => {
						setActiveId('all')
						setSelectedCatrgory(undefined)
					}}
					className={`
						px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap
						border transition cursor-pointer
						${
							activeId === 'all'
								? 'bg-indigo-600 text-white border-indigo-600'
								: 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
						}
					`}
				>
					All
				</button>

				{/* API categories */}
				{categories.map((category: Category) => {
					const isActive = activeId === category.id

					return (
						<button
							key={category.id}
							onClick={() => {
								setActiveId(category.id)
								setSelectedCatrgory(category.id)
							}}
							className={`
								px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap
								border transition cursor-pointer
								${
									isActive
										? 'bg-indigo-600 text-white border-indigo-600'
										: 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
								}
							`}
						>
							{category.name}
						</button>
					)
				})}
			</div>
		</div>
	)
}

export default CategoryTabs
