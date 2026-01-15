import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import {
	Tooltip,
	TooltipContent,
	TooltipTrigger,
} from '@/components/ui/tooltip'

interface ProBadgeProps {
	variant?: 'default' | 'compact' | 'minimal'
	className?: string
	/** Whether to show tooltip explaining PRO seller benefits. Default: true */
	showTooltip?: boolean
}

const PRO_TOOLTIP_TEXT = 'Verified business with premium support and faster shipping'

export default function ProBadge({
	variant = 'default',
	className,
	showTooltip = true,
}: ProBadgeProps) {
	const wrapWithTooltip = (badge: React.ReactNode) => {
		if (!showTooltip) return badge
		return (
			<Tooltip>
				<TooltipTrigger asChild>
					<span className='cursor-help'>{badge}</span>
				</TooltipTrigger>
				<TooltipContent className='max-w-xs text-center'>
					{PRO_TOOLTIP_TEXT}
				</TooltipContent>
			</Tooltip>
		)
	}

	if (variant === 'minimal') {
		return wrapWithTooltip(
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
		return wrapWithTooltip(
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

	return wrapWithTooltip(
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
