'use client'

import type { RichBookData } from '@/lib/@types'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { Book, Check, Sparkles, User, Building, Calendar, Hash, FileText, AlertCircle } from 'lucide-react'
import Image from 'next/image'

type BookPreviewCardProps = {
	data: RichBookData | null
	isLoading?: boolean
	qualityScore?: number
	onApply?: () => void
	className?: string
}

/**
 * Preview card showing book data from ISBN lookup.
 * Displays enriched data and allows user to apply it to the form.
 */
export function BookPreviewCard({
	data,
	isLoading,
	qualityScore = 0,
	onApply,
	className,
}: BookPreviewCardProps) {
	if (isLoading) {
		return (
			<div className={cn('rounded-lg border border-border bg-muted/30 p-4 animate-pulse', className)}>
				<div className='flex gap-4'>
					{/* Cover skeleton */}
					<div className='w-20 h-28 bg-muted rounded-md flex-shrink-0' />
					{/* Content skeleton */}
					<div className='flex-1 space-y-3'>
						<div className='h-5 bg-muted rounded w-3/4' />
						<div className='h-4 bg-muted rounded w-1/2' />
						<div className='h-4 bg-muted rounded w-2/3' />
					</div>
				</div>
			</div>
		)
	}

	if (!data) {
		return null
	}

	const qualityLabel = qualityScore >= 80 ? 'Excellent' : qualityScore >= 60 ? 'Good' : qualityScore >= 40 ? 'Fair' : 'Limited'
	const qualityColor = qualityScore >= 80 ? 'bg-green-500' : qualityScore >= 60 ? 'bg-blue-500' : qualityScore >= 40 ? 'bg-yellow-500' : 'bg-orange-500'

	return (
		<div className={cn('rounded-lg border border-primary/30 bg-primary/5 p-4 space-y-4', className)}>
			{/* Header with quality indicator */}
			<div className='flex items-center justify-between'>
				<div className='flex items-center gap-2 text-primary'>
					<Sparkles className='h-4 w-4' />
					<span className='text-sm font-medium'>Book Found!</span>
				</div>
				<div className='flex items-center gap-2'>
					<div className={cn('h-2 w-2 rounded-full', qualityColor)} />
					<span className='text-xs text-muted-foreground'>
						{qualityLabel} data ({qualityScore}%)
					</span>
				</div>
			</div>

			{/* Book content */}
			<div className='flex gap-4'>
				{/* Cover image */}
				{data.coverUrl ? (
					<div className='relative w-20 h-28 rounded-md overflow-hidden flex-shrink-0 border border-border'>
						<Image
							src={data.coverUrl}
							alt={data.title}
							fill
							className='object-cover'
							sizes='80px'
						/>
					</div>
				) : (
					<div className='w-20 h-28 rounded-md bg-muted flex items-center justify-center flex-shrink-0 border border-border'>
						<Book className='h-8 w-8 text-muted-foreground' />
					</div>
				)}

				{/* Details */}
				<div className='flex-1 min-w-0 space-y-2'>
					<h3 className='font-semibold text-foreground line-clamp-2'>{data.title}</h3>
					
					{data.authors && data.authors.length > 0 && (
						<div className='flex items-center gap-1.5 text-sm text-muted-foreground'>
							<User className='h-3.5 w-3.5 flex-shrink-0' />
							<span className='truncate'>{data.authors.join(', ')}</span>
						</div>
					)}

					<div className='flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground'>
						{data.publisher && (
							<div className='flex items-center gap-1'>
								<Building className='h-3 w-3' />
								<span className='truncate max-w-[150px]'>{data.publisher}</span>
							</div>
						)}
						{data.publishedDate && (
							<div className='flex items-center gap-1'>
								<Calendar className='h-3 w-3' />
								<span>{data.publishedDate.substring(0, 4)}</span>
							</div>
						)}
						{data.numberOfPages > 0 && (
							<div className='flex items-center gap-1'>
								<FileText className='h-3 w-3' />
								<span>{data.numberOfPages} pages</span>
							</div>
						)}
						{data.isbn && (
							<div className='flex items-center gap-1'>
								<Hash className='h-3 w-3' />
								<span>{data.isbn}</span>
							</div>
						)}
					</div>

					{/* Categories */}
					{data.categories && data.categories.length > 0 && (
						<div className='flex flex-wrap gap-1'>
							{data.categories.slice(0, 3).map((cat) => (
								<Badge key={cat} variant='secondary' className='text-xs capitalize'>
									{cat.replace(/_/g, ' ')}
								</Badge>
							))}
						</div>
					)}
				</div>
			</div>

			{/* Description preview */}
			{data.description && (
				<p className='text-sm text-muted-foreground line-clamp-2 border-t border-border pt-3'>
					{data.description}
				</p>
			)}

			{/* Apply button */}
			{onApply && (
				<Button
					type='button'
					onClick={onApply}
					className='w-full gap-2'
					variant='default'
				>
					<Check className='h-4 w-4' />
					Use This Book Data
				</Button>
			)}

			{/* Warning for low quality */}
			{qualityScore < 40 && (
				<div className='flex items-start gap-2 text-xs text-amber-600 bg-amber-50 dark:bg-amber-950/30 rounded-md p-2'>
					<AlertCircle className='h-4 w-4 flex-shrink-0 mt-0.5' />
					<span>Limited data available. You may need to fill in some fields manually.</span>
				</div>
			)}
		</div>
	)
}
