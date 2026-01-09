'use client'

import { Filter, Loader2 } from 'lucide-react'
import { useState, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'

import FilterSidebar from '@/app/home/dashboard/search/components/FilterSidebar'
import HeroSection from '@/app/home/dashboard/search/components/HeroSection'
import ListingsGrid from '@/app/home/dashboard/search/components/ListingsGrid'
import SearchBar from '@/app/home/dashboard/search/components/SearchBar'
import SectionIntro from '@/app/home/dashboard/search/components/SectionIntro'
import SortSelect from '@/app/home/dashboard/search/components/SortSelect'

import { useListings } from '@/hooks/use-listings'
import { useCategories } from '@/hooks/use-get-categories'
import { GetListingsParams } from '@/services/listings'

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

	const { categories } = useCategories()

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

	const { listings, isLoading, isFetching } = useListings({
		categoryId: selectedCategory,
		...sortToParams(sortOption),
		size: 20,
	})

	/**
	 * ⚠️ KNOWN LIMITATION (Jan 9, 2026):
	 * Text search is client-side only. Backend GET /api/listings does not support ?q= parameter.
	 * This means search only works on the current page (20 items).
	 * 
	 * TODO: Add ?q= support to backend ListingController.getListings() with full-text search
	 * on book.title, book.authors, and listing.description.
	 * 
	 * Vision spec (API_CONTRACTS.md line 344) specifies: ?q=haruki murakami
	 */
	const filteredListings = listings.filter(listing => {
		// Text search
		if (searchText) {
			const search = searchText.toLowerCase()
			const matchesTitle = listing.bookTitle.toLowerCase().includes(search)
			const matchesSeller = listing.sellerName.toLowerCase().includes(search)
			const matchesAuthor = listing.authors?.some(a => 
				a.name.toLowerCase().includes(search)
			)
			if (!matchesTitle && !matchesSeller && !matchesAuthor) return false
		}
		
		// Condition filter
		if (selectedConditions.length > 0) {
			if (!selectedConditions.includes(listing.condition)) return false
		}
		
		return true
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
					selectedConditions={selectedConditions}
					onConditionsChange={setSelectedConditions}
					show={showFilters}
					onClose={() => setShowFilters(false)}
				/>

				<section className='lg:col-span-3'>
					<div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4'>
						<div className='flex items-center gap-2'>
							<h2 className='text-xl font-semibold'>
								{filteredListings.length} results
							</h2>
							{isFetching && (
								<Loader2 className='w-4 h-4 animate-spin text-indigo-500' />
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
								className='lg:hidden flex items-center gap-2 px-3 py-2 border rounded-lg hover:bg-gray-50'
							>
								<Filter className='w-4 h-4' />
								Filter
							</button>
						</div>
					</div>

					<SearchBar value={searchText} onChange={setSearchText} />

					{isLoading ? (
						<div className='flex items-center justify-center py-16'>
							<Loader2 className='w-8 h-8 animate-spin text-indigo-500' />
						</div>
					) : (
						<ListingsGrid listings={filteredListings} />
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
				<Loader2 className='w-8 h-8 animate-spin text-indigo-500' />
			</div>
		}>
			<SearchPageContent />
		</Suspense>
	)
}
