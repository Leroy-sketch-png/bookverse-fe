'use client'

import { useEffect, useRef, useState, ReactNode, startTransition } from 'react'
import { Skeleton } from '@/components/ui/skeleton'

interface LazySectionProps {
	children: ReactNode
	/** Height of placeholder while not visible (prevents layout shift) */
	placeholderHeight?: string
	/** Root margin for IntersectionObserver (load before visible) */
	rootMargin?: string
	/** Custom skeleton component */
	skeleton?: ReactNode
	/** Disable lazy loading (useful for above-the-fold content) */
	eager?: boolean
	/** Priority: 'high' = requestIdleCallback, 'low' = wait for visibility */
	priority?: 'high' | 'low'
}

/**
 * LazySection — Defer rendering until component is near viewport
 * 
 * EXTREME OPTIMIZATION:
 * - Uses IntersectionObserver for viewport detection
 * - Uses startTransition to avoid blocking main thread
 * - requestIdleCallback for high-priority sections (loads during idle time)
 * - Configurable rootMargin for prefetch distance
 * 
 * Use for below-the-fold content that makes API calls.
 * Prevents thundering herd of requests on page load.
 * 
 * @example
 * <LazySection placeholderHeight="400px" priority="high">
 *   <ForYouRecommendations />
 * </LazySection>
 */
export function LazySection({
	children,
	placeholderHeight = '200px',
	rootMargin = '100px', // Start loading 100px before visible
	skeleton,
	eager = false,
	priority = 'low',
}: LazySectionProps) {
	const [_isVisible, setIsVisible] = useState(eager)
	const [hasBeenVisible, setHasBeenVisible] = useState(eager)
	const ref = useRef<HTMLDivElement>(null)

	useEffect(() => {
		if (eager || hasBeenVisible) return

		// HIGH PRIORITY: Use requestIdleCallback to load during browser idle time
		// This loads content before it's visible, but only when browser is idle
		if (priority === 'high' && typeof requestIdleCallback !== 'undefined') {
			const idleId = requestIdleCallback(() => {
				startTransition(() => {
					setIsVisible(true)
					setHasBeenVisible(true)
				})
			}, { timeout: 2000 }) // Max 2 second wait
			return () => cancelIdleCallback(idleId)
		}

		// LOW PRIORITY: Standard viewport observation
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					// Use startTransition to avoid blocking interactions
					startTransition(() => {
						setIsVisible(true)
						setHasBeenVisible(true)
					})
					observer.disconnect()
				}
			},
			{ rootMargin }
		)

		if (ref.current) {
			observer.observe(ref.current)
		}

		return () => observer.disconnect()
	}, [rootMargin, eager, hasBeenVisible, priority])

	// Once visible, always render (don't unmount on scroll away)
	if (hasBeenVisible) {
		return <>{children}</>
	}

	// Placeholder until visible
	return (
		<div ref={ref} style={{ minHeight: placeholderHeight }}>
			{skeleton || (
				<div className="space-y-4 animate-pulse">
					<Skeleton className="h-6 w-48" />
					<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
						{Array.from({ length: 4 }).map((_, i) => (
							<Skeleton key={i} className="h-48 rounded-lg" />
						))}
					</div>
				</div>
			)}
		</div>
	)
}

/**
 * Book card skeleton — matches actual BookCard dimensions
 */
export function BookCardSkeleton() {
	return (
		<div className="space-y-2">
			<Skeleton className="aspect-[2/3] rounded-lg" />
			<Skeleton className="h-4 w-3/4" />
			<Skeleton className="h-3 w-1/2" />
			<Skeleton className="h-4 w-1/3" />
		</div>
	)
}

/**
 * Section skeleton — for content sections with header
 */
export function SectionSkeleton({ cardCount = 4 }: { cardCount?: number }) {
	return (
		<div className="space-y-4">
			<div className="flex items-center gap-3">
				<Skeleton className="w-1 h-6 rounded-full" />
				<Skeleton className="h-6 w-40" />
			</div>
			<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
				{Array.from({ length: cardCount }).map((_, i) => (
					<BookCardSkeleton key={i} />
				))}
			</div>
		</div>
	)
}

/**
 * AI Section skeleton — for AI-powered sections with special treatment
 */
export function AISectionSkeleton() {
	return (
		<div className="space-y-4">
			<div className="flex items-center gap-3">
				<Skeleton className="w-1 h-6 rounded-full" />
				<Skeleton className="h-6 w-48" />
				<div className="ml-2 flex items-center gap-1">
					<div className="w-2 h-2 bg-burgundy/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
					<div className="w-2 h-2 bg-burgundy/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
					<div className="w-2 h-2 bg-burgundy/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
				</div>
			</div>
			<p className="text-sm text-stone">AI is finding the perfect books for you...</p>
			<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
				{Array.from({ length: 4 }).map((_, i) => (
					<BookCardSkeleton key={i} />
				))}
			</div>
		</div>
	)
}
