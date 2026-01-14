import * as React from 'react'
import { Slot } from '@radix-ui/react-slot'
import { cva, type VariantProps } from 'class-variance-authority'

import { cn } from '@/lib/utils'

/**
 * Badge Component — Literary Precision
 * 
 * Geometry: Pill shape (rounded-full) — exception to crisp corners
 * This is intentional: badges are meant to be pill-shaped for visual distinction
 */
const badgeVariants = cva(
	'inline-flex items-center justify-center rounded-full border px-2.5 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:ring-2 focus-visible:ring-burgundy/30 transition-colors overflow-hidden',
	{
		variants: {
			variant: {
				default:
					'border-transparent bg-burgundy text-white [a&]:hover:bg-burgundy/90',
				secondary:
					'border-transparent bg-parchment text-charcoal [a&]:hover:bg-linen',
				destructive:
					'border-transparent bg-error text-white [a&]:hover:bg-error/90',
				outline:
					'border-linen text-charcoal bg-white [a&]:hover:bg-parchment',
				success:
					'border-transparent bg-success text-white [a&]:hover:bg-success/90',
				warning:
					'border-transparent bg-warning text-charcoal [a&]:hover:bg-warning/90',
			},
		},
		defaultVariants: {
			variant: 'default',
		},
	},
)

function Badge({
	className,
	variant,
	asChild = false,
	...props
}: React.ComponentProps<'span'> &
	VariantProps<typeof badgeVariants> & { asChild?: boolean }) {
	const Comp = asChild ? Slot : 'span'

	return (
		<Comp
			data-slot='badge'
			className={cn(badgeVariants({ variant }), className)}
			{...props}
		/>
	)
}

export { Badge, badgeVariants }
