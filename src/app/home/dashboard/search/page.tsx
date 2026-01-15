'use client'

import { Filter, Loader2 } from 'lucide-react'
import { useState, useEffect, Suspense, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'

import FilterSidebar from '@/app/home/dashboard/search/components/FilterSidebar'
import HeroSection from '@/app/home/dashboard/search/components/HeroSection'
import ListingsGrid from '@/app/home/dashboard/search/components/ListingsGrid'
import SearchBar from '@/app/home/dashboard/search/components/SearchBar'
import SectionIntro from '@/app/home/dashboard/search/components/SectionIntro'
import SortSelect from '@/app/home/dashboard/search/components/SortSelect'
import { Pagination, PaginationInfo } from '@/components/ui/pagination'

import { useListings } from '@/hooks/use-listings'
import { useCategories } from '@/hooks/use-get-categories'
import { GetListingsParams } from '@/services/listings'
import { useDebounce } from '@/hooks/use-debounce'

type SortOption = 'newest' | 'oldest' | 'price-asc' | 'price-desc' | 'popular'

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
	{ value: 'newest', label: 'Newest First' },
	{ value: 'oldest', label: 'Oldest First' },
	{ value: 'price-asc', label: 'Price: Low to High' },
	{ value: 'price-desc', label: 'Price: High to Low' },
	{ value: 'popular', label: 'Most Popular' },
]

const sortToParams = (sort: SortOption): Pick<GetListingsParams, 'sortBy' | 'sortOrder'> => {
	switch (sort) {
		case 'newest':
			return { sortBy: 'createdAt', sortOrder: 'desc' }
		case 'oldest':
			return { sortBy: 'createdAt', sortOrder: 'asc' }
		case 'price-asc':
			return { sortBy: 'price', sortOrder: 'asc' }
		case 'price-desc':
			return { sortBy: 'price', sortOrder: 'desc' }
		case 'popular':
			return { sortBy: 'soldCount', sortOrder: 'desc' }
	}
}

function SearchPageContent() {
	const searchParams = useSearchParams()
	const [showFilters, setShowFilters] = useState(false)
	const [searchText, setSearchText] = useState('')
	const [selectedCategory, setSelectedCategory] = useState<number | undefined>()
	const [selectedConditions, setSelectedConditions] = useState<string[]>([])
	const [sortOption, setSortOption] = useState<SortOption>('newest')
	const [currentPage, setCurrentPage] = useState(1)

	const { data: categories = [] } = useCategories()

	// Debounce search text to avoid excessive API calls (P1 #14: 500ms is standard)
	const debouncedSearchText = useDebounce(searchText, 500)

	// Read URL params on mount and when they change
	useEffect(() => {
		const q = searchParams.get('q')
		const categorySlug = searchParams.get('category')
		
		if (q) setSearchText(q)
		if (categorySlug && categories.length > 0) {
			// Find category ID by slug
			const matchedCategory = categories.find(
				cat => cat.slug?.toLowerCase() === categorySlug.toLowerCase() ||
				       cat.name.toLowerCase() === categorySlug.toLowerCase()
			)
			if (matchedCategory) {
				setSelectedCategory(matchedCategory.id)
			}
		}
	}, [searchParams, categories])

	// Server-side search: pass query to API
	const { listings, meta, isLoading, isFetching } = useListings({
		q: debouncedSearchText || undefined,
		categoryId: selectedCategory,
		// Pass condition filter to backend (supports single condition)
		condition: selectedConditions.length === 1 ? selectedConditions[0].toUpperCase() : undefined,
		...sortToParams(sortOption),
		page: currentPage,
		size: 20, // Standard page size for search results
	})

	// Reset to page 1 when filters change
	useEffect(() => {
		setCurrentPage(1)
	}, [debouncedSearchText, selectedCategory, selectedConditions, sortOption])

	// Client-side filtering only for multiple conditions (backend supports single condition)
	const filteredListings = useMemo(() => {
		// If 0 or 1 condition selected, backend handles it
		if (selectedConditions.length <= 1) return listings
		// Multiple conditions: client-side filter (rare edge case)
		return listings.filter(listing => selectedConditions.includes(listing.condition))
	}, [listings, selectedConditions])

	return (
		<div className='min-h-screen px-4 md:py-6'>
			<HeroSection />
			<SectionIntro />

			<div className='grid grid-cols-1 lg:grid-cols-4 gap-6 mt-6'>
				<FilterSidebar
					categories={categories}
					selectedCategory={selectedCategory}
					onSelectCategory={setSelectedCategory}
					selectedConditions={selectedConditions}
					onConditionsChange={setSelectedConditions}
					show={showFilters}
					onClose={() => setShowFilters(false)}
				/>

				<section className='lg:col-span-3'>
					<div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4'>
						<div className='flex items-center gap-2'>
							<h2 className='text-xl font-semibold'>
								{/* P2 #25: Show server total, indicate if client-filtered */}
								{meta?.totalItems ?? filteredListings.length} results
								{selectedConditions.length > 0 && filteredListings.length !== (meta?.totalItems ?? 0) && (
									<span className='text-muted-foreground font-normal text-sm ml-1'>
										({filteredListings.length} shown)
									</span>
								)}
								{debouncedSearchText && (
									<span className='text-muted-foreground font-normal'>
										{' '}for &quot;{debouncedSearchText}&quot;
									</span>
								)}
							</h2>
							{isFetching && (
								<Loader2 className='w-4 h-4 animate-spin text-burgundy' />
							)}
						</div>

						<div className='flex items-center gap-4'>
							<SortSelect
								value={sortOption}
								options={SORT_OPTIONS}
								onChange={(v) => setSortOption(v as SortOption)}
							/>

							<button
								onClick={() => setShowFilters(true)}
								className='lg:hidden flex items-center gap-2 px-3 py-2 border rounded-lg hover:bg-parchment'
							>
								<Filter className='w-4 h-4' />
								Filter
							</button>
						</div>
					</div>

					<SearchBar value={searchText} onChange={setSearchText} />

					{isLoading ? (
						<div className='flex items-center justify-center py-16'>
							<Loader2 className='w-8 h-8 animate-spin text-burgundy' />
						</div>
					) : (
						<>
							<ListingsGrid listings={filteredListings} />
							
							{/* Pagination */}
							{meta.totalPages > 1 && (
								<div className='mt-8 flex flex-col items-center gap-4'>
									<Pagination
										currentPage={currentPage}
										totalPages={meta.totalPages}
										onPageChange={setCurrentPage}
									/>
									<PaginationInfo
										currentPage={currentPage}
										pageSize={meta.limit}
										totalItems={meta.totalItems}
									/>
								</div>
							)}
						</>
					)}
				</section>
			</div>
		</div>
	)
}

export default function SearchPage() {
	return (
		<Suspense fallback={
			<div className='min-h-screen flex items-center justify-center'>
				<Loader2 className='w-8 h-8 animate-spin text-burgundy' />
			</div>
		}>
			<SearchPageContent />
		</Suspense>
	)
}
