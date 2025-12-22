'use client'

import { Button } from '@/components/ui/button'
import {
	ChevronLeft,
	ChevronRight,
	ChevronsLeft,
	ChevronsRight,
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface PaginationProps {
	currentPage: number
	totalPages: number
	onPageChange: (page: number) => void
	className?: string
	showFirstLast?: boolean
	siblingCount?: number
}

function generatePaginationRange(
	currentPage: number,
	totalPages: number,
	siblingCount: number = 1,
): (number | 'ellipsis')[] {
	const totalNumbers = siblingCount * 2 + 3 // siblings + current + first + last
	const totalBlocks = totalNumbers + 2 // + 2 ellipsis

	if (totalPages <= totalBlocks) {
		return Array.from({ length: totalPages }, (_, i) => i + 1)
	}

	const leftSiblingIndex = Math.max(currentPage - siblingCount, 1)
	const rightSiblingIndex = Math.min(currentPage + siblingCount, totalPages)

	const shouldShowLeftEllipsis = leftSiblingIndex > 2
	const shouldShowRightEllipsis = rightSiblingIndex < totalPages - 1

	if (!shouldShowLeftEllipsis && shouldShowRightEllipsis) {
		const leftItemCount = 3 + 2 * siblingCount
		const leftRange = Array.from({ length: leftItemCount }, (_, i) => i + 1)
		return [...leftRange, 'ellipsis', totalPages]
	}

	if (shouldShowLeftEllipsis && !shouldShowRightEllipsis) {
		const rightItemCount = 3 + 2 * siblingCount
		const rightRange = Array.from(
			{ length: rightItemCount },
			(_, i) => totalPages - rightItemCount + i + 1,
		)
		return [1, 'ellipsis', ...rightRange]
	}

	const middleRange = Array.from(
		{ length: rightSiblingIndex - leftSiblingIndex + 1 },
		(_, i) => leftSiblingIndex + i,
	)
	return [1, 'ellipsis', ...middleRange, 'ellipsis', totalPages]
}

export function Pagination({
	currentPage,
	totalPages,
	onPageChange,
	className,
	showFirstLast = true,
	siblingCount = 1,
}: PaginationProps) {
	if (totalPages <= 1) return null

	const pages = generatePaginationRange(currentPage, totalPages, siblingCount)

	return (
		<nav
			className={cn('flex items-center justify-center gap-1', className)}
			aria-label='Pagination'
		>
			{/* First Page */}
			{showFirstLast && (
				<Button
					variant='outline'
					size='icon'
					className='h-9 w-9'
					onClick={() => onPageChange(1)}
					disabled={currentPage === 1}
					aria-label='Go to first page'
				>
					<ChevronsLeft className='h-4 w-4' />
				</Button>
			)}

			{/* Previous Page */}
			<Button
				variant='outline'
				size='icon'
				className='h-9 w-9'
				onClick={() => onPageChange(currentPage - 1)}
				disabled={currentPage === 1}
				aria-label='Go to previous page'
			>
				<ChevronLeft className='h-4 w-4' />
			</Button>

			{/* Page Numbers */}
			<div className='flex items-center gap-1'>
				{pages.map((page, index) =>
					page === 'ellipsis' ? (
						<span
							key={`ellipsis-${index}`}
							className='px-2 text-muted-foreground'
						>
							...
						</span>
					) : (
						<Button
							key={page}
							variant={currentPage === page ? 'default' : 'outline'}
							size='icon'
							className='h-9 w-9'
							onClick={() => onPageChange(page)}
							aria-label={`Go to page ${page}`}
							aria-current={currentPage === page ? 'page' : undefined}
						>
							{page}
						</Button>
					),
				)}
			</div>

			{/* Next Page */}
			<Button
				variant='outline'
				size='icon'
				className='h-9 w-9'
				onClick={() => onPageChange(currentPage + 1)}
				disabled={currentPage === totalPages}
				aria-label='Go to next page'
			>
				<ChevronRight className='h-4 w-4' />
			</Button>

			{/* Last Page */}
			{showFirstLast && (
				<Button
					variant='outline'
					size='icon'
					className='h-9 w-9'
					onClick={() => onPageChange(totalPages)}
					disabled={currentPage === totalPages}
					aria-label='Go to last page'
				>
					<ChevronsRight className='h-4 w-4' />
				</Button>
			)}
		</nav>
	)
}

interface PaginationInfoProps {
	currentPage: number
	pageSize: number
	totalItems: number
	className?: string
}

export function PaginationInfo({
	currentPage,
	pageSize,
	totalItems,
	className,
}: PaginationInfoProps) {
	const startItem = (currentPage - 1) * pageSize + 1
	const endItem = Math.min(currentPage * pageSize, totalItems)

	return (
		<p className={cn('text-sm text-muted-foreground', className)}>
			Showing <span className='font-medium'>{startItem}</span> to{' '}
			<span className='font-medium'>{endItem}</span> of{' '}
			<span className='font-medium'>{totalItems}</span> results
		</p>
	)
}

interface PageSizeSelectorProps {
	pageSize: number
	onPageSizeChange: (size: number) => void
	options?: number[]
	className?: string
}

export function PageSizeSelector({
	pageSize,
	onPageSizeChange,
	options = [10, 20, 50, 100],
	className,
}: PageSizeSelectorProps) {
	return (
		<div className={cn('flex items-center gap-2', className)}>
			<span className='text-sm text-muted-foreground'>Show</span>
			<select
				value={pageSize}
				onChange={e => onPageSizeChange(Number(e.target.value))}
				className='px-3 py-1.5 text-sm border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring'
			>
				{options.map(option => (
					<option key={option} value={option}>
						{option}
					</option>
				))}
			</select>
			<span className='text-sm text-muted-foreground'>per page</span>
		</div>
	)
}
