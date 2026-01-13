'use client'

import { BookOpen, Users, ShoppingBag, Star, TrendingUp, Sparkles } from 'lucide-react'
import { usePublicStats } from '@/hooks/use-public-stats'
import { cn } from '@/lib/utils'

/**
 * Platform Statistics Section — Social Proof & Trust Builder
 * 
 * Design Philosophy:
 * - Numbers build trust (Amazon effect)
 * - Animated counters create engagement
 * - Gradient cards add visual richness
 * - Activity indicators show platform is alive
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
			gradient: 'from-blue-500 to-indigo-600',
			iconBg: 'bg-blue-500/20',
			iconColor: 'text-blue-400',
		},
		{
			icon: Users,
			value: stats.totalSellers,
			label: 'Verified Sellers',
			gradient: 'from-emerald-500 to-teal-600',
			iconBg: 'bg-emerald-500/20',
			iconColor: 'text-emerald-400',
		},
		{
			icon: ShoppingBag,
			value: stats.totalOrders,
			label: 'Orders Fulfilled',
			gradient: 'from-purple-500 to-pink-600',
			iconBg: 'bg-purple-500/20',
			iconColor: 'text-purple-400',
		},
		{
			icon: Star,
			value: stats.avgRating,
			label: 'Average Rating',
			gradient: 'from-amber-500 to-orange-600',
			iconBg: 'bg-amber-500/20',
			iconColor: 'text-amber-400',
			isRating: true,
		},
	]

	return (
		<section className='py-8'>
			{/* Header */}
			<div className='flex items-center justify-between mb-6'>
				<div className='flex items-center gap-2'>
					<TrendingUp className='w-5 h-5 text-indigo-500' />
					<h2 className='text-xl font-semibold text-slate-900'>Platform at a Glance</h2>
				</div>
				
				{/* Live activity indicator */}
				{(stats.ordersToday > 0 || stats.newListingsToday > 0) && (
					<div className='flex items-center gap-2 px-3 py-1.5 bg-green-50 border border-green-200 rounded-full'>
						<span className='relative flex h-2 w-2'>
							<span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75'></span>
							<span className='relative inline-flex rounded-full h-2 w-2 bg-green-500'></span>
						</span>
						<span className='text-xs font-medium text-green-700'>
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
			<div className='mt-6 flex items-center justify-center gap-6 py-4 px-6 bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl border border-slate-200'>
				<TrustBadge icon='🔒' label='Secure Payments' />
				<TrustBadge icon='✓' label='Verified Sellers' />
				<TrustBadge icon='🚚' label='Fast Shipping' />
				<TrustBadge icon='💬' label='24/7 Support' />
			</div>
		</section>
	)
}

interface StatCardProps {
	icon: React.ElementType
	value: number
	label: string
	gradient: string
	iconBg: string
	iconColor: string
	isRating?: boolean
}

function StatCard({ icon: Icon, value, label, gradient, iconBg, iconColor, isRating }: StatCardProps) {
	return (
		<div className={cn(
			'relative overflow-hidden rounded-2xl p-5',
			'bg-gradient-to-br shadow-lg',
			gradient
		)}>
			{/* Background decoration */}
			<div className='absolute -top-4 -right-4 w-24 h-24 bg-white/10 rounded-full blur-2xl' />
			<div className='absolute -bottom-4 -left-4 w-20 h-20 bg-white/5 rounded-full blur-xl' />
			
			{/* Content */}
			<div className='relative z-10'>
				<div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-3', iconBg)}>
					<Icon className={cn('w-5 h-5', iconColor)} />
				</div>
				
				<p className='text-3xl font-bold text-white mb-1'>
					{isRating ? (
						<span className='flex items-center gap-1'>
							{value.toFixed(1)}
							<Star className='w-5 h-5 fill-white text-white' />
						</span>
					) : (
						formatNumber(value)
					)}
				</p>
				<p className='text-sm text-white/80 font-medium'>{label}</p>
			</div>
		</div>
	)
}

function TrustBadge({ icon, label }: { icon: string; label: string }) {
	return (
		<div className='flex items-center gap-2 text-sm text-slate-600'>
			<span className='text-lg'>{icon}</span>
			<span className='font-medium hidden sm:inline'>{label}</span>
		</div>
	)
}

function PlatformStatsSkeleton() {
	return (
		<section className='py-8'>
			<div className='h-7 w-48 bg-slate-200 rounded-lg animate-pulse mb-6' />
			<div className='grid grid-cols-2 lg:grid-cols-4 gap-4'>
				{Array.from({ length: 4 }).map((_, i) => (
					<div key={i} className='h-32 bg-slate-200 rounded-2xl animate-pulse' />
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
