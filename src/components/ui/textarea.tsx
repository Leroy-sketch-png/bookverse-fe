import * as React from 'react'

import { cn } from '@/lib/utils'

/**
 * Textarea Component — Literary Precision
 * 
 * Geometry: Crisp corners (rounded-sm = 4px)
 * Colors: Parchment bg, linen border, stone placeholder
 */
function Textarea({ className, ...props }: React.ComponentProps<'textarea'>) {
	return (
		<textarea
			data-slot='textarea'
			className={cn(
				'flex min-h-20 w-full rounded-sm border border-linen bg-parchment px-4 py-3 text-sm text-charcoal placeholder:text-stone outline-none transition-colors focus:border-stone focus:ring-1 focus:ring-burgundy/20 disabled:cursor-not-allowed disabled:opacity-50',
				className,
			)}
			{...props}
		/>
	)
}

export { Textarea }
