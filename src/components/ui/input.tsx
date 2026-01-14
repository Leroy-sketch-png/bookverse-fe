import * as React from 'react'
import { cn } from '@/lib/utils'

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>

/**
 * Input Component — Literary Precision
 * 
 * Geometry: Crisp corners (rounded-sm = 4px)
 * Colors: Parchment bg, linen border, stone placeholder
 */
const Input = React.forwardRef<HTMLInputElement, InputProps>(
	({ className, type, ...props }, ref) => {
		return (
			<input
				ref={ref}
				type={type}
				className={cn(
					'flex h-10 w-full rounded-sm border border-linen bg-parchment px-4 py-2 text-sm text-charcoal placeholder:text-stone outline-none transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:cursor-not-allowed disabled:opacity-50 focus:border-stone focus:ring-1 focus:ring-burgundy/20',
					className,
				)}
				{...props}
			/>
		)
	},
)

Input.displayName = 'Input'

export { Input }
