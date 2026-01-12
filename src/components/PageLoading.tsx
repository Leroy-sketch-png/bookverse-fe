'use client'

import { Loader2 } from 'lucide-react'

interface PageLoadingProps {
	message?: string
}

export default function PageLoading({ message = 'Loading...' }: PageLoadingProps) {
	return (
		<div className='min-h-[60vh] flex items-center justify-center'>
			<div className='flex flex-col items-center gap-4'>
				<Loader2 className='w-10 h-10 animate-spin text-sky-500' />
				<p className='text-slate-500 text-sm'>{message}</p>
			</div>
		</div>
	)
}

/**
 * Grid skeleton for listing/book cards
 */
export function CardGridSkeleton({ count = 8 }: { count?: number }) {
	return (
		<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'>
			{Array.from({ length: count }).map((_, i) => (
				<div key={i} className='animate-pulse'>
					<div className='bg-slate-200 rounded-xl aspect-[3/4] mb-3' />
					<div className='h-4 bg-slate-200 rounded w-3/4 mb-2' />
					<div className='h-3 bg-slate-200 rounded w-1/2 mb-2' />
					<div className='h-5 bg-slate-200 rounded w-1/3' />
				</div>
			))}
		</div>
	)
}

/**
 * Skeleton for book detail page
 */
export function BookDetailSkeleton() {
	return (
		<div className='min-h-screen bg-slate-50 animate-pulse'>
			<div className='mx-auto max-w-7xl px-4 sm:px-8 py-10'>
				{/* Back button skeleton */}
				<div className='h-6 bg-slate-200 rounded w-24 mb-8' />
				
				<div className='grid lg:grid-cols-3 gap-12'>
					{/* Image column */}
					<div className='lg:col-span-1'>
						<div className='bg-slate-200 rounded-3xl aspect-[3/4]' />
					</div>
					
					{/* Details column */}
					<div className='lg:col-span-2 space-y-6'>
						<div className='h-8 bg-slate-200 rounded w-3/4' />
						<div className='h-4 bg-slate-200 rounded w-1/2' />
						<div className='h-6 bg-slate-200 rounded w-1/4' />
						<div className='h-32 bg-slate-200 rounded' />
						<div className='flex gap-4'>
							<div className='h-12 bg-slate-200 rounded-full w-32' />
							<div className='h-12 bg-slate-200 rounded-full flex-1' />
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

/**
 * Skeleton for dashboard content
 */
export function DashboardSkeleton() {
	return (
		<div className='space-y-8 animate-pulse'>
			{/* Hero section */}
			<div className='h-80 bg-slate-200 rounded-3xl' />
			
			{/* Section with cards */}
			<div className='space-y-4'>
				<div className='h-6 bg-slate-200 rounded w-48' />
				<CardGridSkeleton count={5} />
			</div>
			
			{/* Another section */}
			<div className='space-y-4'>
				<div className='h-6 bg-slate-200 rounded w-40' />
				<CardGridSkeleton count={5} />
			</div>
		</div>
	)
}

/**
 * Skeleton for order detail page
 */
export function OrderDetailSkeleton() {
	return (
		<div className='min-h-screen bg-slate-50 animate-pulse'>
			<div className='mx-auto max-w-4xl px-4 sm:px-6 py-8'>
				{/* Back button + Order number header */}
				<div className='flex items-center gap-4 mb-8'>
					<div className='h-8 w-8 bg-slate-200 rounded-full' />
					<div className='h-8 bg-slate-200 rounded w-56' />
					<div className='h-6 bg-slate-200 rounded-full w-24 ml-auto' />
				</div>

				{/* Order timeline */}
				<div className='bg-white rounded-2xl p-6 mb-6'>
					<div className='h-5 bg-slate-200 rounded w-32 mb-4' />
					<div className='flex justify-between'>
						{[1, 2, 3, 4].map(i => (
							<div key={i} className='flex flex-col items-center gap-2'>
								<div className='h-10 w-10 bg-slate-200 rounded-full' />
								<div className='h-3 bg-slate-200 rounded w-16' />
							</div>
						))}
					</div>
				</div>

				{/* Order items */}
				<div className='bg-white rounded-2xl p-6 mb-6'>
					<div className='h-5 bg-slate-200 rounded w-24 mb-4' />
					{[1, 2].map(i => (
						<div key={i} className='flex gap-4 py-4 border-t first:border-0'>
							<div className='h-24 w-20 bg-slate-200 rounded-lg' />
							<div className='flex-1 space-y-2'>
								<div className='h-4 bg-slate-200 rounded w-3/4' />
								<div className='h-3 bg-slate-200 rounded w-1/2' />
								<div className='h-5 bg-slate-200 rounded w-20' />
							</div>
						</div>
					))}
				</div>

				{/* Order summary */}
				<div className='bg-white rounded-2xl p-6'>
					<div className='h-5 bg-slate-200 rounded w-28 mb-4' />
					<div className='space-y-3'>
						<div className='flex justify-between'>
							<div className='h-4 bg-slate-200 rounded w-24' />
							<div className='h-4 bg-slate-200 rounded w-20' />
						</div>
						<div className='flex justify-between'>
							<div className='h-4 bg-slate-200 rounded w-20' />
							<div className='h-4 bg-slate-200 rounded w-16' />
						</div>
						<div className='flex justify-between pt-3 border-t'>
							<div className='h-5 bg-slate-200 rounded w-16' />
							<div className='h-5 bg-slate-200 rounded w-24' />
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}

/**
 * Skeleton for seller dashboard
 */
export function SellerDashboardSkeleton() {
	return (
		<div className='min-h-screen bg-slate-900 animate-pulse'>
			{/* Header */}
			<div className='border-b border-slate-700/50 p-4'>
				<div className='flex items-center justify-between max-w-7xl mx-auto'>
					<div className='flex items-center gap-4'>
						<div className='h-8 w-8 bg-slate-700 rounded-full' />
						<div className='h-6 bg-slate-700 rounded w-40' />
					</div>
					<div className='h-8 bg-slate-700 rounded-full w-24' />
				</div>
			</div>

			{/* Tabs */}
			<div className='border-b border-slate-700/50 p-4'>
				<div className='flex gap-4 max-w-7xl mx-auto'>
					{[1, 2, 3, 4, 5].map(i => (
						<div key={i} className='h-8 bg-slate-700 rounded w-24' />
					))}
				</div>
			</div>

			{/* Stats cards */}
			<div className='p-6 max-w-7xl mx-auto'>
				<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8'>
					{[1, 2, 3, 4].map(i => (
						<div key={i} className='bg-slate-800 rounded-xl p-6'>
							<div className='h-4 bg-slate-700 rounded w-24 mb-2' />
							<div className='h-8 bg-slate-700 rounded w-20' />
						</div>
					))}
				</div>

				{/* Content area */}
				<div className='bg-slate-800 rounded-xl p-6'>
					<div className='h-6 bg-slate-700 rounded w-32 mb-6' />
					<div className='space-y-4'>
						{[1, 2, 3, 4, 5].map(i => (
							<div key={i} className='flex gap-4 p-4 bg-slate-700/50 rounded-lg'>
								<div className='h-16 w-12 bg-slate-600 rounded' />
								<div className='flex-1 space-y-2'>
									<div className='h-4 bg-slate-600 rounded w-3/4' />
									<div className='h-3 bg-slate-600 rounded w-1/2' />
								</div>
								<div className='h-8 bg-slate-600 rounded w-20' />
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	)
}

/**
 * Skeleton for my account page
 */
export function MyAccountSkeleton() {
	return (
		<div className='min-h-screen bg-slate-50 animate-pulse'>
			<div className='mx-auto max-w-4xl px-4 sm:px-6 py-8'>
				{/* Header */}
				<div className='flex items-center gap-6 mb-8'>
					<div className='h-24 w-24 bg-slate-200 rounded-full' />
					<div className='space-y-2'>
						<div className='h-8 bg-slate-200 rounded w-48' />
						<div className='h-4 bg-slate-200 rounded w-32' />
					</div>
				</div>

				{/* Profile sections */}
				<div className='space-y-6'>
					{[1, 2, 3].map(section => (
						<div key={section} className='bg-white rounded-2xl p-6'>
							<div className='h-5 bg-slate-200 rounded w-32 mb-4' />
							<div className='grid grid-cols-2 gap-4'>
								{[1, 2, 3, 4].map(field => (
									<div key={field} className='space-y-2'>
										<div className='h-3 bg-slate-200 rounded w-20' />
										<div className='h-10 bg-slate-200 rounded' />
									</div>
								))}
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

/**
 * Skeleton for cart page
 */
export function CartSkeleton() {
	return (
		<div className='min-h-screen bg-slate-50 animate-pulse'>
			<div className='mx-auto max-w-4xl px-4 sm:px-6 py-8'>
				{/* Header */}
				<div className='h-8 bg-slate-200 rounded w-32 mb-8' />

				{/* Cart items */}
				<div className='bg-white rounded-2xl p-6 mb-6'>
					{[1, 2, 3].map(i => (
						<div key={i} className='flex gap-4 py-4 border-t first:border-0'>
							<div className='h-28 w-20 bg-slate-200 rounded-lg' />
							<div className='flex-1 space-y-2'>
								<div className='h-5 bg-slate-200 rounded w-3/4' />
								<div className='h-4 bg-slate-200 rounded w-1/2' />
								<div className='h-6 bg-slate-200 rounded w-24' />
							</div>
							<div className='flex flex-col items-end gap-2'>
								<div className='h-8 bg-slate-200 rounded w-24' />
								<div className='h-8 bg-slate-200 rounded w-8' />
							</div>
						</div>
					))}
				</div>

				{/* Summary */}
				<div className='bg-white rounded-2xl p-6'>
					<div className='space-y-3'>
						<div className='flex justify-between'>
							<div className='h-4 bg-slate-200 rounded w-24' />
							<div className='h-4 bg-slate-200 rounded w-20' />
						</div>
						<div className='flex justify-between pt-3 border-t'>
							<div className='h-5 bg-slate-200 rounded w-16' />
							<div className='h-5 bg-slate-200 rounded w-24' />
						</div>
					</div>
					<div className='h-12 bg-slate-200 rounded-full mt-6' />
				</div>
			</div>
		</div>
	)
}

/**
 * Skeleton for checkout page
 */
export function CheckoutSkeleton() {
	return (
		<div className='min-h-screen bg-slate-50 animate-pulse'>
			<div className='mx-auto max-w-5xl px-4 sm:px-6 py-8'>
				{/* Stepper */}
				<div className='flex justify-between mb-8'>
					{[1, 2, 3].map(i => (
						<div key={i} className='flex items-center gap-2'>
							<div className='h-10 w-10 bg-slate-200 rounded-full' />
							<div className='h-4 bg-slate-200 rounded w-20' />
						</div>
					))}
				</div>

				<div className='grid lg:grid-cols-3 gap-8'>
					{/* Form area */}
					<div className='lg:col-span-2 bg-white rounded-2xl p-6'>
						<div className='h-6 bg-slate-200 rounded w-40 mb-6' />
						<div className='space-y-4'>
							{[1, 2, 3, 4].map(i => (
								<div key={i} className='space-y-2'>
									<div className='h-4 bg-slate-200 rounded w-24' />
									<div className='h-12 bg-slate-200 rounded' />
								</div>
							))}
						</div>
					</div>

					{/* Summary sidebar */}
					<div className='bg-white rounded-2xl p-6 h-fit'>
						<div className='h-6 bg-slate-200 rounded w-32 mb-4' />
						<div className='space-y-3'>
							{[1, 2].map(i => (
								<div key={i} className='flex gap-3'>
									<div className='h-16 w-12 bg-slate-200 rounded' />
									<div className='flex-1 space-y-1'>
										<div className='h-4 bg-slate-200 rounded w-full' />
										<div className='h-3 bg-slate-200 rounded w-16' />
									</div>
								</div>
							))}
						</div>
						<div className='border-t mt-4 pt-4 space-y-2'>
							<div className='flex justify-between'>
								<div className='h-4 bg-slate-200 rounded w-20' />
								<div className='h-4 bg-slate-200 rounded w-16' />
							</div>
							<div className='flex justify-between'>
								<div className='h-5 bg-slate-200 rounded w-16' />
								<div className='h-5 bg-slate-200 rounded w-20' />
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}
