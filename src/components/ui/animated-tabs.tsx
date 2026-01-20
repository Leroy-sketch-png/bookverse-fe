'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

/**
 * AnimatedTabs - A consistent, accessible tab component with smooth indicator animation.
 * 
 * Features:
 * - Smooth sliding indicator using framer-motion layoutId
 * - Full ARIA compliance (role, aria-selected, aria-controls)
 * - Keyboard accessible with visible focus states
 * - Support for badges/counts on tabs
 * - Spring-based physics for natural feel
 * 
 * Usage:
 * ```tsx
 * <AnimatedTabs
 *   tabs={[
 *     { id: 'description', label: 'Description' },
 *     { id: 'sellers', label: 'Sellers', badge: 5 },
 *   ]}
 *   activeTab="description"
 *   onTabChange={(id) => setActiveTab(id)}
 *   layoutId="unique-page-identifier"
 * />
 * ```
 */

export interface Tab {
	/** Unique identifier for the tab */
	id: string
	/** Display label for the tab */
	label: string
	/** Optional badge count (e.g., number of items) */
	badge?: number
	/** Optional badge label (shown instead of count) */
	badgeLabel?: string
}

export interface AnimatedTabsProps {
	/** Array of tab definitions */
	tabs: Tab[]
	/** Currently active tab id */
	activeTab: string
	/** Callback when tab changes */
	onTabChange: (tabId: string) => void
	/** Unique layoutId for framer-motion (prevents animation conflicts between instances) */
	layoutId: string
	/** Optional aria-label for the tablist */
	ariaLabel?: string
	/** Optional className for the container */
	className?: string
	/** Gap between tabs (tailwind class, default: gap-6) */
	gap?: string
}

export function AnimatedTabs({
	tabs,
	activeTab,
	onTabChange,
	layoutId,
	ariaLabel = 'Content tabs',
	className,
	gap = 'gap-6',
}: AnimatedTabsProps) {
	return (
		<div
			className={cn('flex font-semibold text-sm', gap, className)}
			role='tablist'
			aria-label={ariaLabel}
		>
			{tabs.map((tab) => {
				const isActive = activeTab === tab.id
				return (
					<button
						key={tab.id}
						type='button'
						role='tab'
						aria-selected={isActive}
						aria-controls={`${tab.id}-panel`}
						id={`${tab.id}-tab`}
						onClick={() => onTabChange(tab.id)}
						className={cn(
							'relative pb-2 transition-colors flex items-center gap-2',
							'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-burgundy focus-visible:ring-offset-2 rounded-sm',
							isActive
								? 'text-burgundy'
								: 'text-stone hover:text-walnut'
						)}
					>
						{tab.label}
						{/* Badge */}
						{(tab.badge !== undefined || tab.badgeLabel) && (
							<span className='text-xs bg-burgundy/10 text-burgundy px-2 py-0.5 rounded-full'>
								{tab.badgeLabel ?? tab.badge}
							</span>
						)}
						{/* Animated indicator */}
						{isActive && (
							<motion.div
								layoutId={layoutId}
								className='absolute bottom-0 left-0 right-0 h-0.5 bg-burgundy'
								transition={{ type: 'spring', stiffness: 500, damping: 30 }}
							/>
						)}
					</button>
				)
			})}
		</div>
	)
}

/**
 * TabPanel wrapper with proper ARIA attributes
 */
export interface TabPanelProps {
	/** The tab id this panel corresponds to */
	id: string
	/** Whether this panel is currently visible */
	isActive: boolean
	/** Panel content */
	children: React.ReactNode
	/** Optional className */
	className?: string
}

export function TabPanel({ id, isActive, children, className }: TabPanelProps) {
	if (!isActive) return null

	return (
		<div
			id={`${id}-panel`}
			role='tabpanel'
			aria-labelledby={`${id}-tab`}
			className={className}
		>
			{children}
		</div>
	)
}
