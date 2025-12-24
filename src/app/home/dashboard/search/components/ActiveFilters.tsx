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
		<div className='bg-white/80 p-3 rounded-xl shadow-sm mb-4 flex flex-wrap gap-2'>
			{filters.map(f => (
				<div
					key={f}
					className='bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full flex 
                    items-center gap-2 text-sm'
				>
					{f}
					<button onClick={() => onRemove(f)}>
						<X className='w-3 h-3' />
					</button>
				</div>
			))}

			<button
				onClick={onClear}
				className='ml-auto text-sm text-blue-600 font-medium'
			>
				Clear all
			</button>
		</div>
	)
}
