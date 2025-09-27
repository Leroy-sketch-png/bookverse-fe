'use client'

import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface LoadingButtonProps {
	text?: string
	className?: string
}

export function LoadingButton({
	text = 'Loading...',
	className,
}: LoadingButtonProps) {
	return (
		<Button disabled className={cn('relative py-5', className)}>
			<Loader2 className='mr-1 h-4 w-4 animate-spin' aria-hidden='true' />
			{text}
		</Button>
	)
}
