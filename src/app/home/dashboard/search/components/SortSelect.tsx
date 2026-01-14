'use client'

import { useState, useEffect } from 'react'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'

type SortOption = {
	value: string
	label: string
}

type Props = {
	value: string
	options: SortOption[]
	onChange: (v: string) => void
}

export default function SortSelect({ value, options, onChange }: Props) {
	// Prevent hydration mismatch from Radix Select generating different IDs on server vs client
	const [mounted, setMounted] = useState(false)
	useEffect(() => {
		setMounted(true)
	}, [])
	
	// Show a placeholder during SSR to prevent hydration mismatch
	if (!mounted) {
		return (
			<div className='flex items-center gap-2'>
				<span className='text-sm text-walnut whitespace-nowrap hidden sm:inline'>Sort by:</span>
				<div className='w-48 h-10 bg-white/90 backdrop-blur-md border border-stone rounded-xl animate-pulse' />
			</div>
		)
	}

	return (
		<div className='flex items-center gap-2'>
			<span className='text-sm text-walnut whitespace-nowrap hidden sm:inline'>Sort by:</span>

			<Select value={value} onValueChange={onChange}>
				<SelectTrigger
					className='
                    w-48
            bg-white/90 backdrop-blur-md
            border-stone
            rounded-xl
            text-sm font-medium
            shadow-sm
            hover:border-stone
            focus:ring-2 focus:ring-burgundy/40
          '
				>
					<SelectValue />
				</SelectTrigger>

				<SelectContent
					className='
            rounded-xl
            border-stone
            shadow-lg
          '
				>
					{options.map(opt => (
						<SelectItem
							key={opt.value}
							value={opt.value}
							className='text-sm cursor-pointer'
						>
							{opt.label}
						</SelectItem>
					))}
				</SelectContent>
			</Select>
		</div>
	)
}
