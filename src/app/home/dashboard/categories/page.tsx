'use client'

import CategoryHeroSection from '@/app/home/dashboard/categories/components/HeroSection'
import CategoryBooksSection from '@/app/home/dashboard/categories/components/CategoryBooksSection'

import { useCategories } from '@/hooks/use-get-categories'

const CategoryPage = () => {
	const { categories, loading, error } = useCategories()

	if (loading) {
		return (
			<div className='py-10 text-center text-muted-foreground'>
				Loading categories...
			</div>
		)
	}

	if (error) {
		return <div className='py-10 text-center text-red-500'>{error}</div>
	}

	return (
		<main className='space-y-12 md:py-6 py-4'>
			<CategoryHeroSection title='Categories' />

			{categories.map(category => (
				<CategoryBooksSection
					key={category.id}
					categoryId={category.id}
					categorySlug={category.slug}
					title={category.name}
					description={category.description}
				/>
			))}
		</main>
	)
}

export default CategoryPage
