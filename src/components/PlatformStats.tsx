'use client'

import { BookOpen, Users, ShoppingBag, Star, TrendingUp, Shield, Truck, MessageCircle } from 'lucide-react'
import { usePublicStats } from '@/hooks/use-public-stats'
import { designTokens } from '@/lib/design-tokens'

/**
 * Platform Statistics Section — Social Proof & Trust Builder
 * 
 * Design Philosophy:
 * - Numbers build trust (Amazon effect)
 * - Literary aesthetic — elegant, not flashy
 * - Activity indicators show platform is alive
 * - Warm colors from the design system
 */
export default function PlatformStats() {
	const { stats, isLoading } = usePublicStats()

	if (isLoading) {
		return <PlatformStatsSkeleton />
	}

	if (!stats) return null

	const statItems = [
		{
			icon: BookOpen,
			value: stats.totalBooks,
			label: 'Books Available',
			color: designTokens.colors.forest,
		},
		{
			icon: Users,
			value: stats.totalSellers,
			label: 'Active Sellers',
			color: designTokens.colors.navy,
		},
		{
			icon: ShoppingBag,
			value: stats.totalOrders,
			label: 'Orders Fulfilled',
			color: designTokens.colors.burgundy,
		},
		{
			icon: Star,
			value: stats.avgRating,
			label: 'Average Rating',
			color: designTokens.colors.gold,
			isRating: true,
		},
	]

	return (
		<section className='py-8'>
			{/* Header */}
			<div className='flex items-center justify-between mb-6'>
				<div className='flex items-center gap-2'>
					<TrendingUp className='w-5 h-5' style={{ color: designTokens.colors.burgundy }} />
					<h2 
						className='text-xl font-semibold'
						style={{ 
							color: designTokens.colors.text.primary,
							fontFamily: designTokens.typography.fontFamily.serif
						}}
					>
						Platform at a Glance
					</h2>
				</div>
				
				{/* Live activity indicator */}
				{(stats.ordersToday > 0 || stats.newListingsToday > 0) && (
					<div 
						className='flex items-center gap-2 px-3 py-1.5 rounded-full border'
						style={{ 
							backgroundColor: `${designTokens.colors.forest}10`,
							borderColor: `${designTokens.colors.forest}30`
						}}
					>
						<span className='relative flex h-2 w-2'>
							<span 
								className='animate-ping absolute inline-flex h-full w-full rounded-full opacity-75'
								style={{ backgroundColor: designTokens.colors.forest }}
							/>
							<span 
								className='relative inline-flex rounded-full h-2 w-2'
								style={{ backgroundColor: designTokens.colors.forest }}
							/>
						</span>
						<span 
							className='text-xs font-medium'
							style={{ color: designTokens.colors.forest }}
						>
							{stats.ordersToday > 0 && `${stats.ordersToday} orders today`}
							{stats.ordersToday > 0 && stats.newListingsToday > 0 && ' • '}
							{stats.newListingsToday > 0 && `${stats.newListingsToday} new books`}
						</span>
					</div>
				)}
			</div>

			{/* Stats Grid */}
			<div className='grid grid-cols-2 lg:grid-cols-4 gap-4'>
				{statItems.map((stat, index) => (
					<StatCard key={index} {...stat} />
				))}
			</div>

			{/* Trust Banner */}
			<div 
				className='mt-6 flex items-center justify-center gap-6 py-4 px-6 rounded border'
				style={{ 
					backgroundColor: designTokens.colors.parchment,
					borderColor: designTokens.colors.border.light
				}}
			>
				<TrustBadge icon={<Shield className='w-4 h-4' />} label='Secure Payments' />
				<TrustBadge icon={<Users className='w-4 h-4' />} label='Active Sellers' />
				<TrustBadge icon={<Truck className='w-4 h-4' />} label='Fast Shipping' />
				<TrustBadge icon={<MessageCircle className='w-4 h-4' />} label='Community Support' />
			</div>
		</section>
	)
}

interface StatCardProps {
	icon: React.ElementType
	value: number
	label: string
	color: string
	isRating?: boolean
}

function StatCard({ icon: Icon, value, label, color, isRating }: StatCardProps) {
	return (
		<div 
			className='relative overflow-hidden rounded p-5 border transition-all duration-300 hover:shadow-literary'
			style={{ 
				backgroundColor: designTokens.colors.ivory,
				borderColor: designTokens.colors.border.light
			}}
		>
			{/* Subtle corner accent */}
			<div 
				className='absolute top-0 right-0 w-16 h-16 opacity-10 rounded-bl-full'
				style={{ backgroundColor: color }}
			/>
			
			{/* Content */}
			<div className='relative z-10'>
				<div 
					className='w-10 h-10 rounded-lg flex items-center justify-center mb-3'
					style={{ backgroundColor: `${color}15` }}
				>
					<Icon className='w-5 h-5' style={{ color }} />
				</div>
				
				<p 
					className='text-3xl font-bold mb-1'
					style={{ 
						color: designTokens.colors.text.primary,
						fontFamily: designTokens.typography.fontFamily.serif
					}}
				>
					{isRating ? (
						<span className='flex items-center gap-1'>
							{value.toFixed(1)}
							<Star className='w-5 h-5 fill-current' style={{ color: designTokens.colors.gold }} />
						</span>
					) : (
						formatNumber(value)
					)}
				</p>
				<p 
					className='text-sm font-medium'
					style={{ color: designTokens.colors.text.muted }}
				>
					{label}
				</p>
			</div>
		</div>
	)
}

function TrustBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
	return (
		<div 
			className='flex items-center gap-2 text-sm'
			style={{ color: designTokens.colors.text.secondary }}
		>
			<span style={{ color: designTokens.colors.burgundy }}>{icon}</span>
			<span className='font-medium hidden sm:inline'>{label}</span>
		</div>
	)
}

function PlatformStatsSkeleton() {
	return (
		<section className='py-8'>
			<div 
				className='h-7 w-48 rounded-lg animate-pulse mb-6'
				style={{ backgroundColor: designTokens.colors.parchment }}
			/>
			<div className='grid grid-cols-2 lg:grid-cols-4 gap-4'>
				{Array.from({ length: 4 }).map((_, i) => (
					<div 
						key={i} 
						className='h-32 rounded-xl animate-pulse'
						style={{ backgroundColor: designTokens.colors.parchment }}
					/>
				))}
			</div>
		</section>
	)
}

/**
 * Format large numbers with K/M suffix
 */
function formatNumber(num: number): string {
	if (num >= 1000000) {
		return (num / 1000000).toFixed(1) + 'M'
	}
	if (num >= 1000) {
		return (num / 1000).toFixed(1) + 'K'
	}
	return num.toLocaleString()
}
