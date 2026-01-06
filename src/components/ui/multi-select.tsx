'use client'

import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'

type Option<T extends string | number> = {
	label: string
	value: T
}

interface MultiSelectProps<T extends string | number> {
	label: string
	options: Option<T>[]
	value: T[]
	onChange: (values: T[]) => void
	error?: string
	/** Whether to show the "Other" option. Defaults to true for backward compatibility. */
	showOther?: boolean
}

export default function MultiSelect<T extends string | number>({
	label,
	options,
	value,
	onChange,
	error,
	showOther = true,
}: MultiSelectProps<T>) {
	const toggleOption = (val: T) => {
		// Handle special "other" case for string values
		if (typeof val === 'string' && val === 'other') {
			if (value.includes(val)) {
				onChange([])
			} else {
				onChange([val])
			}
			return
		}

		const filtered = typeof val === 'string' 
			? value.filter(v => v !== 'other' as T)
			: value

		if (filtered.includes(val)) {
			onChange(filtered.filter(v => v !== val))
		} else {
			onChange([...filtered, val])
		}
	}

	// Build options list, optionally including "Other"
	const displayOptions = showOther && typeof options[0]?.value === 'string'
		? [...options, { label: 'Other', value: 'other' as T }]
		: options

	return (
		<div className='flex flex-col gap-2'>
			<span className='text-sm font-medium text-black'>{label}</span>
			<div className='flex gap-2 flex-wrap'>
				{displayOptions.map(option => {
					const isActive = value.includes(option.value)
					return (
						<Button
							key={String(option.value)}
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
