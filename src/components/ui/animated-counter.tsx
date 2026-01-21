'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView, motion } from 'framer-motion'

interface AnimatedCounterProps {
	value: number
	duration?: number
	formatFn?: (value: number) => string
	className?: string
}

/**
 * Animated counter that counts up from 0 to target value when in view.
 * Uses requestAnimationFrame for smooth 60fps animation.
 */
export function AnimatedCounter({
	value,
	duration = 1500,
	formatFn = (v) => v.toLocaleString(),
	className = '',
}: AnimatedCounterProps) {
	const [displayValue, setDisplayValue] = useState(0)
	const ref = useRef<HTMLSpanElement>(null)
	const isInView = useInView(ref, { once: true, margin: '-50px' })
	const hasAnimated = useRef(false)

	useEffect(() => {
		if (!isInView || hasAnimated.current || value === 0) return
		hasAnimated.current = true

		const startTime = performance.now()
		const startValue = 0
		const endValue = value
		let animationFrameId: number | null = null

		const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4)

		const animate = (currentTime: number) => {
			const elapsed = currentTime - startTime
			const progress = Math.min(elapsed / duration, 1)
			const easedProgress = easeOutQuart(progress)
			const current = startValue + (endValue - startValue) * easedProgress

			setDisplayValue(current)

			if (progress < 1) {
				animationFrameId = requestAnimationFrame(animate)
			} else {
				setDisplayValue(endValue)
			}
		}

		animationFrameId = requestAnimationFrame(animate)
		
		// Cleanup on unmount
		return () => {
			if (animationFrameId) {
				cancelAnimationFrame(animationFrameId)
			}
		}
	}, [isInView, value, duration])

	return (
		<motion.span
			ref={ref}
			className={className}
			initial={{ opacity: 0, y: 10 }}
			animate={isInView ? { opacity: 1, y: 0 } : {}}
			transition={{ duration: 0.3 }}
		>
			{formatFn(displayValue)}
		</motion.span>
	)
}

interface AnimatedCurrencyProps {
	value: number
	currency?: string
	locale?: string
	duration?: number
	className?: string
}

/**
 * Specialized animated counter for currency values.
 */
export function AnimatedCurrency({
	value,
	currency = 'VND',
	locale = 'vi-VN',
	duration = 1500,
	className = '',
}: AnimatedCurrencyProps) {
	const formatCurrency = (v: number) =>
		new Intl.NumberFormat(locale, {
			style: 'currency',
			currency,
			maximumFractionDigits: 0,
		}).format(Math.round(v))

	return (
		<AnimatedCounter
			value={value}
			duration={duration}
			formatFn={formatCurrency}
			className={className}
		/>
	)
}

interface AnimatedPercentProps {
	value: number
	decimals?: number
	duration?: number
	className?: string
}

/**
 * Specialized animated counter for percentage values.
 */
export function AnimatedPercent({
	value,
	decimals = 1,
	duration = 1500,
	className = '',
}: AnimatedPercentProps) {
	const formatPercent = (v: number) => `${v.toFixed(decimals)}%`

	return (
		<AnimatedCounter
			value={value}
			duration={duration}
			formatFn={formatPercent}
			className={className}
		/>
	)
}
