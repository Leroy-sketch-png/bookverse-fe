import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ProBadgeProps {
	variant?: 'default' | 'compact' | 'minimal'
	className?: string
}

export default function ProBadge({
	variant = 'default',
	className,
}: ProBadgeProps) {
	if (variant === 'minimal') {
		return (
			<span
				className={cn(
					'inline-flex items-center gap-1 text-orange-600 font-semibold text-xs',
					className,
				)}
			>
				<Star className='h-3 w-3 fill-orange-600' />
				PRO
			</span>
		)
	}

	if (variant === 'compact') {
		return (
			<span
				className={cn(
					'inline-flex items-center gap-1 px-2 py-0.5 bg-orange-100 text-orange-700 rounded-full font-medium text-xs border border-orange-200',
					className,
				)}
			>
				<Star className='h-3 w-3 fill-orange-700' />
				PRO
			</span>
		)
	}

	return (
		<span
			className={cn(
				'inline-flex items-center gap-1.5 px-3 py-1 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full font-bold text-sm shadow-md',
				className,
			)}
		>
			<Star className='h-4 w-4 fill-white' />
			PRO SELLER
		</span>
	)
}
