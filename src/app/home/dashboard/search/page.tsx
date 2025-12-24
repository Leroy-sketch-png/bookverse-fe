'use client'

import { Filter } from 'lucide-react'
import { useEffect, useState } from 'react'

import ActiveFilters from '@/app/home/dashboard/search/components/ActiveFilters'
import BookGrid from '@/app/home/dashboard/search/components/BookGrid'
import FilterSidebar from '@/app/home/dashboard/search/components/FilterSidebar'
import HeroSection from '@/app/home/dashboard/search/components/HeroSection'
import SearchBar from '@/app/home/dashboard/search/components/SearchBar'
import SectionIntro from '@/app/home/dashboard/search/components/SectionIntro'
import SortSelect from '@/app/home/dashboard/search/components/SortSelect'

import { booksData } from '@/app/home/dashboard/search/data/books'
import { useSearchFilters } from '@/hooks/useSearchFilters'

/* -------------------- MOCK DATA -------------------- */

const quickCategories = [
	{ name: 'Fiction', count: 124 },
	{ name: 'Business', count: 58 },
	{ name: 'Science', count: 92 },
	{ name: 'Kids', count: 41 },
]

const filters = {
	Category: ['Fiction', 'Non-fiction', 'Textbooks', 'Vietnamese'],
	Condition: ['New', 'Used', 'Like New'],
	Price: ['Under $10', '$10 - $20', '$20 - $50', 'Above $50'],
}

const sortOptions = [
	'Best Match',
	'Price: Low to High',
	'Price: High to Low',
	'Newest Listings',
]

/* -------------------- PAGE -------------------- */

export default function SearchPage() {
	const [showFilters, setShowFilters] = useState(false)
	const [activeCategory, setActiveCategory] = useState<string | null>(null)
	const PAGE_SIZE = 8

	/* -------- SEARCH LOGIC -------- */
	const {
		searchInput,
		setSearchInput,
		result,
		total,
		activeFilters,
		toggleFilter,
		clearFilter,
		clearAllFilters,
		sortBy,
		setSortBy,
	} = useSearchFilters({
		data: booksData,
		debounceMs: 500,
	})

	/* -------- RESET PAGE WHEN SEARCH / FILTER CHANGE -------- */
	useEffect(() => {
		setActiveCategory(null)
	}, [searchInput, activeFilters, sortBy])

	return (
		<div className='min-h-screen px-4 md:py-6 md:mb-10 mb-4'>
			{/* HERO */}
			<HeroSection />

			<SectionIntro />

			{/* MAIN LAYOUT */}
			<div className='grid grid-cols-1 lg:grid-cols-4 gap-6 mt-6'>
				{/* FILTER SIDEBAR */}
				<FilterSidebar
					filters={filters}
					activeFilters={activeFilters}
					toggleFilter={toggleFilter}
					show={showFilters}
					onClose={() => setShowFilters(false)}
				/>

				{/* CONTENT */}
				<section className='lg:col-span-3'>
					{/* HEADER */}
					<div className='flex flex-col sm:flex-row sm:justify-between sm:items-end gap-3 mb-5'>
						<h2 className='inline-flex items-baseline gap-2 text-2xl font-semibold text-gray-900'>
							{total}
							<span className='text-lg font-normal text-gray-500'>
								results found
							</span>
						</h2>

						<div className='flex flex-wrap items-center gap-3'>
							<button
								onClick={() => setShowFilters(true)}
								className='lg:hidden inline-flex items-center gap-1.5 rounded-xl
        bg-cyan-50 text-cyan-700 px-3 py-1.5 text-sm font-semibold
        hover:bg-cyan-100 transition'
							>
								<Filter className='w-4 h-4' />
								Filter
							</button>

							<SortSelect
								value={sortBy}
								options={sortOptions}
								onChange={setSortBy}
							/>
						</div>
					</div>

					{/* SEARCH */}
					<SearchBar value={searchInput} onChange={setSearchInput} />

					{/* ACTIVE FILTERS */}
					<ActiveFilters
						filters={activeFilters}
						onRemove={clearFilter}
						onClear={clearAllFilters}
					/>

					{/* RESULTS */}
					<BookGrid books={result} pageSize={PAGE_SIZE} />
				</section>
			</div>
		</div>
	)
}
