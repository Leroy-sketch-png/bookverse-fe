'use client'

import { X } from 'lucide-react'

type Props = {
	filters: string[]
	onRemove: (f: string) => void
	onClear: () => void
}

export default function ActiveFilters({ filters, onRemove, onClear }: Props) {
	if (filters.length === 0) return null

	return (
		<div className='flex flex-wrap items-center gap-2 mb-4 p-3 bg-white/90 backdrop-blur-md rounded shadow-literary'>
			{filters.map(f => (
				<div
					key={f}
					className='flex items-center gap-1.5 bg-gold-50 text-gold-800 px-3 py-1.5 rounded-full text-sm font-medium shadow-sm hover:bg-gold-100 transition'
				>
					{f}
					<button
						onClick={() => onRemove(f)}
						className='p-0.5 rounded-full hover:bg-gold-200 transition'
					>
						<X className='w-3 h-3' />
					</button>
				</div>
			))}

			<button
				onClick={onClear}
				className='ml-auto text-sm font-semibold text-gold-700 hover:underline transition'
			>
				Clear all
			</button>
		</div>
	)
}
