'use client'

import { Filter } from 'lucide-react'
import { useState } from 'react'

import BookGrid from '@/app/home/dashboard/search/components/BookGrid'
import FilterSidebar from '@/app/home/dashboard/search/components/FilterSidebar'
import HeroSection from '@/app/home/dashboard/search/components/HeroSection'
import SearchBar from '@/app/home/dashboard/search/components/SearchBar'
import SectionIntro from '@/app/home/dashboard/search/components/SectionIntro'

import { useBooks } from '@/hooks/use-books'
import { useCategories } from '@/hooks/use-get-categories'

export default function SearchPage() {
	const [showFilters, setShowFilters] = useState(false)
	const [searchText, setSearchText] = useState('')
	const [selectedCategory, setSelectedCategory] = useState<number | undefined>()

	const { categories } = useCategories()

	const { books, loading } = useBooks({
		q: searchText || undefined,
		category_id: selectedCategory,
		page: 0,
		limit: 20,
	})

	return (
		<div className='min-h-screen px-4 md:py-6'>
			<HeroSection />
			<SectionIntro />

			<div className='grid grid-cols-1 lg:grid-cols-4 gap-6 mt-6'>
				<FilterSidebar
					categories={categories}
					selectedCategory={selectedCategory}
					onSelectCategory={setSelectedCategory}
					show={showFilters}
					onClose={() => setShowFilters(false)}
				/>

				<section className='lg:col-span-3'>
					<div className='flex justify-between items-center mb-4'>
						<h2 className='text-xl font-semibold'>
							{books.length} results found
						</h2>

						<button
							onClick={() => setShowFilters(true)}
							className='lg:hidden flex items-center gap-2'
						>
							<Filter className='w-4 h-4' />
							Filter
						</button>
					</div>

					<SearchBar value={searchText} onChange={setSearchText} />

					<BookGrid books={books} />
				</section>
			</div>
		</div>
	)
}
