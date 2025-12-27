'use client'

import CategoryHeroSection from '@/app/home/dashboard/categories/components/HeroSection'
import CategoryBooksSection from '@/app/home/dashboard/categories/components/CategoryBooksSection'
import { mockCategories } from '@/mocks/data/mockData'

const CategoryPage = () => {
	return (
		<main className='space-y-12 md:py-6 py-4'>
			<CategoryHeroSection title='Categories' />

			{mockCategories.map(category => (
				<CategoryBooksSection
					key={category.slug}
					categorySlug={category.slug}
					title={category.name}
					description={category.description}
				/>
			))}
		</main>
	)
}

export default CategoryPage
