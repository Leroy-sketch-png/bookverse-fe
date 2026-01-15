import { useEffect, useRef, useCallback } from 'react'

/**
 * Custom hook for IntersectionObserver-based infinite scroll.
 * Triggers a callback when the observed element becomes visible.
 *
 * @param callback - Function to call when element is visible (e.g., fetchNextPage)
 * @param options - IntersectionObserver options
 * @returns Ref to attach to the sentinel element
 */
export function useIntersectionObserver<T extends HTMLElement = HTMLDivElement>(
	callback: () => void,
	options: {
		enabled?: boolean
		threshold?: number
		rootMargin?: string
	} = {}
) {
	const { enabled = true, threshold = 0, rootMargin = '100px' } = options
	const observerRef = useRef<IntersectionObserver | null>(null)
	const elementRef = useRef<T | null>(null)

	const setRef = useCallback((node: T | null) => {
		// Disconnect previous observer
		if (observerRef.current) {
			observerRef.current.disconnect()
			observerRef.current = null
		}

		if (!node || !enabled) return

		// Create new observer
		observerRef.current = new IntersectionObserver(
			(entries) => {
				const [entry] = entries
				if (entry.isIntersecting) {
					callback()
				}
			},
			{ threshold, rootMargin }
		)

		observerRef.current.observe(node)
		elementRef.current = node
	}, [callback, enabled, threshold, rootMargin])

	// Cleanup on unmount
	useEffect(() => {
		return () => {
			if (observerRef.current) {
				observerRef.current.disconnect()
			}
		}
	}, [])

	return setRef
}
