'use client'

import { useState } from 'react'
import { usePlatformStats } from '@/hooks/use-admin'
import {
	Users,
	DollarSign,
	Package,
	AlertTriangle,
	TrendingUp,
	TrendingDown,
	Crown,
	Store,
	ShoppingBag,
	Shield,
	Scale,
	UserCheck,
	Calendar,
} from 'lucide-react'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'

const PERIOD_OPTIONS = [
	{ value: '7', label: 'Last 7 days' },
	{ value: '30', label: 'Last 30 days' },
	{ value: '90', label: 'Last 90 days' },
	{ value: '365', label: 'Last year' },
]

export default function StatsOverview() {
	const [period, setPeriod] = useState('30')
	const { data, isLoading, error } = usePlatformStats(parseInt(period, 10))

	if (isLoading) {
		return (
			<div className='space-y-8'>
				{/* Period selector skeleton */}
				<div className='flex items-center gap-2'>
					<Skeleton className='h-10 w-36 bg-slate-700 rounded-md' />
				</div>
				{/* Primary stats grid skeleton */}
				<div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
					{[1, 2, 3, 4].map((i) => (
						<div key={i} className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-6'>
							<Skeleton className='h-4 w-24 bg-slate-700 mb-3' />
							<Skeleton className='h-8 w-20 bg-slate-700 mb-2' />
							<Skeleton className='h-3 w-16 bg-slate-700' />
						</div>
					))}
				</div>
				{/* Secondary stats grid skeleton */}
				<div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
					{[1, 2, 3, 4].map((i) => (
						<div key={i} className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-4'>
							<Skeleton className='h-3 w-20 bg-slate-700 mb-2' />
							<Skeleton className='h-6 w-16 bg-slate-700' />
						</div>
					))}
				</div>
			</div>
		)
	}

	if (error || !data?.result) {
		return (
			<div className='bg-red-500/10 border border-red-500/20 rounded-xl p-6 text-center'>
				<AlertTriangle className='w-8 h-8 text-red-400 mx-auto mb-3' />
				<p className='text-red-400'>Failed to load platform statistics</p>
			</div>
		)
	}

	const stats = data.result

	const TrendIndicator = ({ value }: { value: number }) => {
		const isPositive = value >= 0
		const Icon = isPositive ? TrendingUp : TrendingDown
		return (
			<span
				className={`flex items-center gap-1 text-xs font-medium ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}
			>
				<Icon className='w-3 h-3' />
				{Math.abs(value).toFixed(1)}%
			</span>
		)
	}

	return (
		<div className='space-y-8'>
			{/* Period Selector */}
			<div className='flex items-center justify-between'>
				<h2 className='text-lg font-semibold text-white'>Platform Overview</h2>
				<div className='flex items-center gap-2'>
					<Calendar className='w-4 h-4 text-slate-400' />
					<Select value={period} onValueChange={setPeriod}>
						<SelectTrigger className='w-40 bg-slate-800 border-slate-700 text-white'>
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							{PERIOD_OPTIONS.map(opt => (
								<SelectItem key={opt.value} value={opt.value}>
									{opt.label}
								</SelectItem>
							))}
						</SelectContent>
					</Select>
				</div>
			</div>

			{/* Main Stats Grid */}
			<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4'>
				{/* Users Card */}
				<div className='bg-gradient-to-br from-blue-500/10 to-blue-600/5 border border-blue-500/20 rounded-xl p-6'>
					<div className='flex items-center justify-between mb-4'>
						<div className='p-2 bg-blue-500/20 rounded-lg'>
							<Users className='w-5 h-5 text-blue-400' />
						</div>
						<TrendIndicator value={stats.users.trend} />
					</div>
					<p className='text-3xl font-bold text-white mb-1'>
						{stats.users.total.toLocaleString()}
					</p>
					<p className='text-sm text-slate-400'>Total Users</p>
					<div className='mt-4 pt-4 border-t border-slate-700/50 grid grid-cols-3 gap-2 text-center'>
						<div>
							<p className='text-sm font-semibold text-white'>
								{stats.users.buyers.toLocaleString()}
							</p>
							<p className='text-xs text-slate-500'>Buyers</p>
						</div>
						<div>
							<p className='text-sm font-semibold text-white'>
								{stats.users.sellers.toLocaleString()}
							</p>
							<p className='text-xs text-slate-500'>Sellers</p>
						</div>
						<div>
							<p className='text-sm font-semibold text-yellow-400'>
								{stats.users.proSellers.toLocaleString()}
							</p>
							<p className='text-xs text-slate-500'>PRO</p>
						</div>
					</div>
				</div>

				{/* Revenue Card */}
				<div className='bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border border-emerald-500/20 rounded-xl p-6'>
					<div className='flex items-center justify-between mb-4'>
						<div className='p-2 bg-emerald-500/20 rounded-lg'>
							<DollarSign className='w-5 h-5 text-emerald-400' />
						</div>
						<TrendIndicator value={stats.revenue.trend} />
					</div>
					<p className='text-3xl font-bold text-white mb-1'>
						${stats.revenue.total.toLocaleString()}
					</p>
					<p className='text-sm text-slate-400'>Total Revenue</p>
					<div className='mt-4 pt-4 border-t border-slate-700/50 grid grid-cols-2 gap-2 text-center'>
						<div>
							<p className='text-sm font-semibold text-emerald-400'>
								${stats.revenue.platformFee.toLocaleString()}
							</p>
							<p className='text-xs text-slate-500'>Platform Fee</p>
						</div>
						<div>
							<p className='text-sm font-semibold text-white'>
								{stats.revenue.transactionCount.toLocaleString()}
							</p>
							<p className='text-xs text-slate-500'>Transactions</p>
						</div>
					</div>
				</div>

				{/* Listings Card */}
				<div className='bg-gradient-to-br from-purple-500/10 to-purple-600/5 border border-purple-500/20 rounded-xl p-6'>
					<div className='flex items-center justify-between mb-4'>
						<div className='p-2 bg-purple-500/20 rounded-lg'>
							<Package className='w-5 h-5 text-purple-400' />
						</div>
						<TrendIndicator value={stats.listings.trend} />
					</div>
					<p className='text-3xl font-bold text-white mb-1'>
						{stats.listings.active.toLocaleString()}
					</p>
					<p className='text-sm text-slate-400'>Active Listings</p>
					<div className='mt-4 pt-4 border-t border-slate-700/50 grid grid-cols-2 gap-2 text-center'>
						<div>
							<p className='text-sm font-semibold text-white'>
								{stats.listings.available.toLocaleString()}
							</p>
							<p className='text-xs text-slate-500'>Available</p>
						</div>
						<div>
							<p className='text-sm font-semibold text-emerald-400'>
								{stats.listings.sold.toLocaleString()}
							</p>
							<p className='text-xs text-slate-500'>Sold</p>
						</div>
					</div>
				</div>

				{/* Issues Card */}
				<div className='bg-gradient-to-br from-orange-500/10 to-orange-600/5 border border-orange-500/20 rounded-xl p-6'>
					<div className='flex items-center justify-between mb-4'>
						<div className='p-2 bg-orange-500/20 rounded-lg'>
							<AlertTriangle className='w-5 h-5 text-orange-400' />
						</div>
						<TrendIndicator value={stats.issues.trend} />
					</div>
					<p className='text-3xl font-bold text-white mb-1'>
						{stats.issues.pending.toLocaleString()}
					</p>
					<p className='text-sm text-slate-400'>Pending Issues</p>
					<div className='mt-4 pt-4 border-t border-slate-700/50 grid grid-cols-3 gap-2 text-center'>
						<div>
							<p className='text-sm font-semibold text-orange-400'>
								{stats.issues.moderation}
							</p>
							<p className='text-xs text-slate-500'>Moderation</p>
						</div>
						<div>
							<p className='text-sm font-semibold text-red-400'>
								{stats.issues.disputes}
							</p>
							<p className='text-xs text-slate-500'>Disputes</p>
						</div>
						<div>
							<p className='text-sm font-semibold text-yellow-400'>
								{stats.issues.verifications}
							</p>
							<p className='text-xs text-slate-500'>Verifications</p>
						</div>
					</div>
				</div>
			</div>

			{/* Quick Actions */}
			<div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
				<QuickAction
					icon={Crown}
					label='Review PRO Applications'
					count={stats.issues.verifications}
					color='yellow'
					href='?tab=pro-applications'
				/>
				<QuickAction
					icon={Shield}
					label='Moderation Queue'
					count={stats.issues.moderation}
					color='orange'
					href='/moderation?tab=listings'
				/>
				<QuickAction
					icon={Scale}
					label='Open Disputes'
					count={stats.issues.disputes}
					color='red'
					href='/moderation?tab=disputes'
				/>
			</div>

			{/* Info Banner */}
			<div className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-6'>
				<div className='flex items-start gap-4'>
					<div className='p-2 bg-sky-500/20 rounded-lg'>
						<UserCheck className='w-5 h-5 text-sky-400' />
					</div>
					<div>
						<h3 className='text-lg font-semibold text-white mb-1'>
							Platform Health
						</h3>
						<p className='text-sm text-slate-400'>
							Statistics are calculated based on the last 30 days of activity.
							All trends compare to the previous 30-day period. Use the tabs
							above to manage PRO applications and other admin functions.
						</p>
					</div>
				</div>
			</div>
		</div>
	)
}

interface QuickActionProps {
	icon: typeof Crown
	label: string
	count: number
	color: 'yellow' | 'orange' | 'red'
	href?: string
	disabled?: boolean
}

function QuickAction({
	icon: Icon,
	label,
	count,
	color,
	href,
	disabled,
}: QuickActionProps) {
	const colorClasses = {
		yellow: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400',
		orange: 'bg-orange-500/10 border-orange-500/20 text-orange-400',
		red: 'bg-red-500/10 border-red-500/20 text-red-400',
	}

	const Component = disabled ? 'div' : 'a'
	const props = disabled ? {} : { href }

	return (
		<Component
			{...props}
			className={`
        ${colorClasses[color]} 
        border rounded-xl p-4 flex items-center justify-between
        ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:bg-opacity-20 cursor-pointer transition-colors'}
      `}
		>
			<div className='flex items-center gap-3'>
				<Icon className='w-5 h-5' />
				<span className='font-medium text-white'>{label}</span>
			</div>
			{count > 0 && (
				<span
					className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${colorClasses[color]}`}
				>
					{count}
				</span>
			)}
			{disabled && (
				<span className='text-xs text-slate-500 ml-2'>Coming Soon</span>
			)}
		</Component>
	)
}
