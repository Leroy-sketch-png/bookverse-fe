'use client'

import { Search, X } from 'lucide-react'
import { Input } from '@/components/ui/input'

type Props = {
	value: string
	onChange: (v: string) => void
}

export default function SearchBar({ value, onChange }: Props) {
	return (
		<div className='relative md:mb-5 mb-4'>
			{/* Icon search */}
			<Search
				className='
					pointer-events-none
					absolute left-4 top-1/2 -translate-y-1/2
					w-5 h-5 text-stone z-10
				'
			/>

			<Input
				value={value}
				onChange={e => onChange(e.target.value)}
				placeholder='Search by title, author, or ISBN...'
				className='
					pl-12 pr-10 py-3.5
					rounded
					bg-white/90 backdrop-blur-md
					border-stone
					text-sm
					placeholder:text-stone
					shadow-sm
					transition
					focus-visible:ring-2
					focus-visible:ring-gold
					focus-visible:ring-offset-0
				'
			/>

			{/* Clear button */}
			{value && (
				<button
					onClick={() => onChange('')}
					className='
						absolute right-3 top-1/2 -translate-y-1/2
						text-stone hover:text-walnut
						transition
					'
				>
					<X className='w-4 h-4' />
				</button>
			)}
		</div>
	)
}
