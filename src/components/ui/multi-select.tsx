'use client'

import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Option = {
	label: string
	value: string
}

interface MultiSelectProps {
	label: string
	options: Option[]
	value: string[]
	onChange: (values: string[]) => void
	error?: string
}

export default function MultiSelect({
	label,
	options,
	value,
	onChange,
	error,
}: MultiSelectProps) {
	const toggleOption = (val: string) => {
		if (val === 'other') {
			if (value.includes('other')) {
				onChange([])
			} else {
				onChange(['other'])
			}
			return
		}

		const filtered = value.filter(v => v !== 'other')

		if (filtered.includes(val)) {
			onChange(filtered.filter(v => v !== val))
		} else {
			onChange([...filtered, val])
		}
	}

	return (
		<div className='flex flex-col gap-2'>
			<span className='text-sm font-medium text-black'>{label}</span>
			<div className='flex gap-2 flex-wrap'>
				{[...options, { label: 'Other', value: 'other' }].map(option => {
					const isActive = value.includes(option.value)
					return (
						<Button
							key={option.value}
							variant={isActive ? 'secondary' : 'outline'}
							onClick={() => toggleOption(option.value)}
							className='flex items-center gap-2 rounded-full cursor-pointer'
							type='button'
						>
							<span>{option.label}</span>
							{isActive && <Check className='w-4 h-4' />}
						</Button>
					)
				})}
			</div>

			{error && <p className='text-sm text-red-600 mt-1'>{error}</p>}
		</div>
	)
}
