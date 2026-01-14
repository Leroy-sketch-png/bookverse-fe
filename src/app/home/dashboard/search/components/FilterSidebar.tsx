'use client'

import { Filter } from 'lucide-react'
import { Category } from '@/lib/@types'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

const CONDITIONS = [
	{ value: 'NEW', label: 'New' },
	{ value: 'LIKE_NEW', label: 'Like New' },
	{ value: 'GOOD', label: 'Good' },
	{ value: 'ACCEPTABLE', label: 'Acceptable' },
] as const

type Props = {
	categories: Category[]
	selectedCategory?: number
	onSelectCategory: (id?: number) => void
	selectedConditions: string[]
	onConditionsChange: (conditions: string[]) => void
	show: boolean
	onClose: () => void
}

export default function FilterSidebar({
	categories,
	selectedCategory,
	onSelectCategory,
	selectedConditions,
	onConditionsChange,
	show,
	onClose,
}: Props) {
	const toggleCondition = (condition: string) => {
		if (selectedConditions.includes(condition)) {
			onConditionsChange(selectedConditions.filter(c => c !== condition))
		} else {
			onConditionsChange([...selectedConditions, condition])
		}
	}

	return (
		<aside
			className={`bg-white/90 backdrop-blur-md rounded shadow-literary p-5
				border border-linen z-30
				transition-all duration-300
				md:sticky md:top-20 h-fit space-y-6
				${show ? 'block' : 'hidden lg:block'}
			`}
		>
			{/* Header */}
			<div className='flex items-center justify-between'>
				<h2 className='text-lg font-semibold flex items-center gap-2 text-charcoal'>
					<Filter className='w-4 h-4 text-burgundy' />
					Filters
				</h2>

				<button
					className='lg:hidden text-sm text-burgundy font-semibold hover:underline'
					onClick={onClose}
				>
					Close
				</button>
			</div>

			{/* Categories Section */}
			<div>
				<h3 className='text-sm font-medium text-walnut mb-3'>Categories</h3>
				<div className='flex flex-wrap gap-2'>
					{/* ALL */}
					<button
						onClick={() => onSelectCategory(undefined)}
						className={`px-3 py-1.5 rounded-full text-sm font-medium transition
							${selectedCategory === undefined
									? 'bg-burgundy text-white'
									: 'bg-linen text-walnut hover:bg-stone'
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
									${active
											? 'bg-burgundy text-white'
											: 'bg-linen text-walnut hover:bg-stone'
										}
								`}
							>
								{cat.name}
							</button>
						)
					})}
				</div>
			</div>

			{/* Condition Section */}
			<div>
				<h3 className='text-sm font-medium text-walnut mb-3'>Book Condition</h3>
				<div className='space-y-2'>
					{CONDITIONS.map(({ value, label }) => (
						<div key={value} className='flex items-center gap-2'>
							<Checkbox
								id={`condition-${value}`}
								checked={selectedConditions.includes(value)}
								onCheckedChange={() => toggleCondition(value)}
							/>
							<Label
								htmlFor={`condition-${value}`}
								className='text-sm text-walnut cursor-pointer'
							>
								{label}
							</Label>
						</div>
					))}
				</div>
			</div>

			{/* Clear Filters */}
			{(selectedCategory || selectedConditions.length > 0) && (
				<button
					onClick={() => {
						onSelectCategory(undefined)
						onConditionsChange([])
					}}
					className='w-full py-2 text-sm text-burgundy font-medium hover:underline'
				>
					Clear all filters
				</button>
			)}
		</aside>
	)
}
