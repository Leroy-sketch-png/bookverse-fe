'use client'

import { Clock } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { cn } from '@/lib/utils'

/**
 * P5 #155: Checkout session expiration countdown timer.
 * Shows remaining time to complete checkout, warns at 5 minutes,
 * and auto-redirects when expired.
 */

interface SessionTimerProps {
	expiresAt: string
	className?: string
}

export function SessionTimer({ expiresAt, className }: SessionTimerProps) {
	const router = useRouter()
	const [timeLeft, setTimeLeft] = useState<number | null>(null)
	const [hasWarned, setHasWarned] = useState(false)

	useEffect(() => {
		if (!expiresAt) return

		const calculateTimeLeft = () => {
			const now = new Date().getTime()
			const expiry = new Date(expiresAt).getTime()
			return Math.max(0, Math.floor((expiry - now) / 1000))
		}

		setTimeLeft(calculateTimeLeft())

		const interval = setInterval(() => {
			const remaining = calculateTimeLeft()
			setTimeLeft(remaining)

			// Warn at 5 minutes
			if (remaining <= 300 && remaining > 0 && !hasWarned) {
				setHasWarned(true)
				toast.warning('Your checkout session expires in 5 minutes!', {
					position: 'top-center',
					autoClose: 5000,
				})
			}

			// Session expired
			if (remaining <= 0) {
				clearInterval(interval)
				sessionStorage.removeItem('checkoutSessionId')
				toast.error('Your checkout session has expired. Please start again.', {
					position: 'top-center',
				})
				router.replace('/home/cart')
			}
		}, 1000)

		return () => clearInterval(interval)
	}, [expiresAt, router, hasWarned])

	if (timeLeft === null) return null

	const minutes = Math.floor(timeLeft / 60)
	const seconds = timeLeft % 60

	// Visual urgency levels
	const isUrgent = timeLeft <= 300 // 5 minutes
	const isCritical = timeLeft <= 60 // 1 minute

	return (
		<div
			className={cn(
				'flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full transition-colors',
				isCritical
					? 'bg-red-100 text-red-700 animate-pulse'
					: isUrgent
						? 'bg-amber-100 text-amber-700'
						: 'bg-muted text-muted-foreground',
				className
			)}
		>
			<Clock className='w-4 h-4' />
			<span>
				{minutes}:{seconds.toString().padStart(2, '0')} remaining
			</span>
		</div>
	)
}
