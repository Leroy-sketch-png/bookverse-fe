'use client'

import { Filter } from 'lucide-react'

type Props = {
	filters: Record<string, string[]>
	activeFilters: string[]
	toggleFilter: (f: string) => void
	show: boolean
	onClose: () => void
}

export default function FilterSidebar({
	filters,
	activeFilters,
	toggleFilter,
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
					<Filter className='w-4 h-4 text-cyan-600' />
					Filters
				</h2>

				<button
					className='lg:hidden text-sm text-cyan-600 font-semibold hover:underline'
					onClick={onClose}
				>
					Close
				</button>
			</div>

			{/* Filter groups */}
			<div className='space-y-8'>
				{Object.entries(filters).map(([group, options]) => (
					<div key={group}>
						<h3 className='text-xs font-bold uppercase tracking-wide text-gray-500 mb-3'>
							{group}
						</h3>

						{/* CATEGORY → Chips */}
						{group === 'Category' && (
							<div className='flex flex-wrap gap-2'>
								{options.map(option => {
									const active = activeFilters.includes(option)

									return (
										<button
											key={option}
											onClick={() => toggleFilter(option)}
											className={`px-3 py-1.5 rounded-full text-sm font-medium transition
												${
													active
														? 'bg-cyan-600 text-white shadow-sm'
														: 'bg-gray-100 text-gray-700 hover:bg-gray-200'
												}
											`}
										>
											{option}
										</button>
									)
								})}
							</div>
						)}

						{/* CONDITION + PRICE → Segmented buttons */}
						{group !== 'Category' && (
							<div className='grid grid-cols-2 gap-2'>
								{options.map(option => {
									const active = activeFilters.includes(option)

									return (
										<button
											key={option}
											onClick={() => toggleFilter(option)}
											className={`rounded-xl py-2 text-sm font-medium transition text-center
												${
													active
														? 'bg-cyan-600 text-white shadow-sm'
														: 'bg-gray-100 text-gray-700 hover:bg-gray-200'
												}
											`}
										>
											{option}
										</button>
									)
								})}
							</div>
						)}
					</div>
				))}
			</div>
		</aside>
	)
}
