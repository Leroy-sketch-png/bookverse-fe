'use client'

import { cn } from '@/lib/utils'
import { Sparkles, Star, ThumbsUp, BookOpen, AlertCircle } from 'lucide-react'

export type BookCondition =
	| 'new'
	| 'like_new'
	| 'very_good'
	| 'good'
	| 'acceptable'

interface ConditionOption {
	value: BookCondition
	label: string
	description: string
	icon: React.ReactNode
	colorClass: string
}

const conditionOptions: ConditionOption[] = [
	{
		value: 'new',
		label: 'New',
		description: 'Brand new, never opened or read',
		icon: <Sparkles className='h-5 w-5' />,
		colorClass:
			'border-emerald-200 bg-emerald-50 hover:border-emerald-400 data-[selected=true]:border-emerald-500 data-[selected=true]:bg-emerald-100 data-[selected=true]:ring-2 data-[selected=true]:ring-emerald-500/20',
	},
	{
		value: 'like_new',
		label: 'Like New',
		description: 'Pristine condition, minimal signs of handling',
		icon: <Star className='h-5 w-5' />,
		colorClass:
			'border-burgundy-200 bg-burgundy-50 hover:border-burgundy-400 data-[selected=true]:border-burgundy-500 data-[selected=true]:bg-burgundy-100 data-[selected=true]:ring-2 data-[selected=true]:ring-burgundy-500/20',
	},
	{
		value: 'very_good',
		label: 'Very Good',
		description: 'Light wear, no major defects or markings',
		icon: <ThumbsUp className='h-5 w-5' />,
		colorClass:
			'border-gold-200 bg-gold-50 hover:border-gold-400 data-[selected=true]:border-gold-500 data-[selected=true]:bg-gold-100 data-[selected=true]:ring-2 data-[selected=true]:ring-gold-500/20',
	},
	{
		value: 'good',
		label: 'Good',
		description: 'Normal wear from reading, fully readable',
		icon: <BookOpen className='h-5 w-5' />,
		colorClass:
			'border-amber-200 bg-amber-50 hover:border-amber-400 data-[selected=true]:border-amber-500 data-[selected=true]:bg-amber-100 data-[selected=true]:ring-2 data-[selected=true]:ring-amber-500/20',
	},
	{
		value: 'acceptable',
		label: 'Acceptable',
		description: 'Visible wear, markings or damage, but complete',
		icon: <AlertCircle className='h-5 w-5' />,
		colorClass:
			'border-orange-200 bg-orange-50 hover:border-orange-400 data-[selected=true]:border-orange-500 data-[selected=true]:bg-orange-100 data-[selected=true]:ring-2 data-[selected=true]:ring-orange-500/20',
	},
]

interface ConditionSelectorProps {
	value: BookCondition
	onChange: (value: BookCondition) => void
	disabled?: boolean
	className?: string
}

export function ConditionSelector({
	value,
	onChange,
	disabled,
	className,
}: ConditionSelectorProps) {
	return (
		<div
			className={cn(
				'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3',
				className,
			)}
			role='radiogroup'
			aria-label='Book condition'
		>
			{conditionOptions.map(option => (
				<button
					key={option.value}
					type='button'
					role='radio'
					aria-checked={value === option.value}
					data-selected={value === option.value}
					disabled={disabled}
					onClick={() => onChange(option.value)}
					className={cn(
						'relative flex flex-col items-center p-4 rounded-lg border-2 transition-all duration-200 cursor-pointer text-center',
						'focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
						'disabled:opacity-50 disabled:cursor-not-allowed',
						option.colorClass,
					)}
				>
					<div
						className={cn(
							'mb-2 transition-transform duration-200',
							value === option.value && 'scale-110',
						)}
					>
						{option.icon}
					</div>
					<span className='font-semibold text-sm'>{option.label}</span>
					<span className='text-xs text-muted-foreground mt-1 leading-tight'>
						{option.description}
					</span>
					{value === option.value && (
						<div className='absolute top-2 right-2'>
							<div className='w-2 h-2 rounded-full bg-current animate-pulse' />
						</div>
					)}
				</button>
			))}
		</div>
	)
}

export { conditionOptions }
