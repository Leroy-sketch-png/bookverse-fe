'use client'

import { useState, useEffect, useCallback } from 'react'

/**
 * Hook to detect online/offline status.
 * Returns current online status and provides a way to show offline warnings.
 * 
 * @example
 * const { isOnline, wasOffline } = useOnlineStatus()
 * if (!isOnline) return <OfflineBanner />
 */
export function useOnlineStatus() {
	const [isOnline, setIsOnline] = useState(true)
	const [wasOffline, setWasOffline] = useState(false)

	useEffect(() => {
		// Check if we're in a browser environment
		if (typeof window === 'undefined') return

		// Set initial state
		setIsOnline(navigator.onLine)

		const handleOnline = () => {
			setIsOnline(true)
			// Track that we recovered from offline state
			if (!navigator.onLine) {
				setWasOffline(true)
			}
		}

		const handleOffline = () => {
			setIsOnline(false)
			setWasOffline(true)
		}

		window.addEventListener('online', handleOnline)
		window.addEventListener('offline', handleOffline)

		return () => {
			window.removeEventListener('online', handleOnline)
			window.removeEventListener('offline', handleOffline)
		}
	}, [])

	// Reset the wasOffline flag
	const clearWasOffline = useCallback(() => {
		setWasOffline(false)
	}, [])

	return {
		isOnline,
		wasOffline,
		clearWasOffline,
	}
}

export default useOnlineStatus
