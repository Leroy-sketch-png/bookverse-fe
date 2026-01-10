'use client'

import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

import CategoryBooks from '@/components/CategoryBooks'

interface CategoryBooksSectionProps {
	title: string
	description?: string | null
	categoryId: number
	categorySlug?: string
}

const CategoryBooksSection = ({
	title,
	description = 'Explore books in this category',
	categoryId,
	categorySlug,
}: CategoryBooksSectionProps) => {
	// Build search URL with category filter
	const viewAllUrl = categorySlug
		? `/home/dashboard/search?category=${encodeURIComponent(categorySlug)}`
		: `/home/dashboard/search?categoryId=${categoryId}`

	return (
		<section
			id={`category-${categoryId}`}
			className='px-4 md:px-6 flex flex-col gap-3 md:gap-4 scroll-mt-24'
		>
			<div className='flex items-start justify-between gap-4'>
				<div className='flex flex-col'>
					<h2 className='text-xl font-bold'>{title}</h2>
					<p className='text-sm text-muted-foreground'>{description}</p>
				</div>
				<Link
					href={viewAllUrl}
					className='flex items-center gap-1 text-sm font-medium text-primary hover:underline whitespace-nowrap mt-1'
				>
					View All
					<ChevronRight className='h-4 w-4' />
				</Link>
			</div>

			<CategoryBooks categoryId={categoryId} />
		</section>
	)
}

export default CategoryBooksSection
