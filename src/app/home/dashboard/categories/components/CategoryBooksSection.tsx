'use client'

import CategoryBooks from '@/components/CategoryBooks'

interface CategoryBooksSectionProps {
	title: string
	description?: string
	categorySlug: string
}

const CategoryBooksSection = ({
	title,
	description = 'Explore books in this category',
	categorySlug,
}: CategoryBooksSectionProps) => {
	return (
		<section
			id={`category-${categorySlug}`}
			className='px-4 md:px-6 flex flex-col gap-3 md:gap-4 scroll-mt-24'
		>
			<div className='flex flex-col'>
				<h2 className='text-xl font-bold'>{title}</h2>
				<p className='text-sm text-muted-foreground'>{description}</p>
			</div>

			<CategoryBooks categorySlug={categorySlug} />
		</section>
	)
}

export default CategoryBooksSection
