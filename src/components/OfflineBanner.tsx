'use client'

import { WifiOff, RefreshCw } from 'lucide-react'
import { useOnlineStatus } from '@/hooks/use-online-status'
import { cn } from '@/lib/utils'

/**
 * Global offline status banner.
 * Shows a warning when the user loses internet connection.
 * Automatically hides when connection is restored.
 */
export function OfflineBanner() {
	const { isOnline } = useOnlineStatus()

	if (isOnline) return null

	return (
		<div
			className={cn(
				'fixed bottom-0 left-0 right-0 z-50',
				'bg-amber-500 text-white',
				'px-4 py-3',
				'flex items-center justify-center gap-3',
				'animate-in slide-in-from-bottom duration-300'
			)}
		>
			<WifiOff className="w-5 h-5" />
			<span className="font-medium">
				You&apos;re offline. Some features may be unavailable.
			</span>
			<button
				type="button"
				onClick={() => window.location.reload()}
				className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-600 rounded-full text-sm font-medium hover:bg-amber-700 transition"
				aria-label="Retry connection"
			>
				<RefreshCw className="w-3.5 h-3.5" />
				Retry
			</button>
		</div>
	)
}

export default OfflineBanner
