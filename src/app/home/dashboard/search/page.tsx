'use client'

import { Filter, Loader2, Sparkles } from 'lucide-react'
import { useState, useEffect, Suspense, useMemo, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'

import FilterSidebar from '@/app/home/dashboard/search/components/FilterSidebar'
import HeroSection from '@/app/home/dashboard/search/components/HeroSection'
import ListingsGrid from '@/app/home/dashboard/search/components/ListingsGrid'
import SearchBar from '@/app/home/dashboard/search/components/SearchBar'
import SectionIntro from '@/app/home/dashboard/search/components/SectionIntro'
import SortSelect from '@/app/home/dashboard/search/components/SortSelect'

import { useInfiniteListings } from '@/hooks/use-listings'
import { useCategories } from '@/hooks/use-get-categories'
import { useSearchParse } from '@/hooks/use-ai'
import { GetListingsParams } from '@/services/listings'
import { useDebounce } from '@/hooks/use-debounce'
import { useIntersectionObserver } from '@/hooks/use-intersection-observer'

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

// Detect if query looks like natural language (has price/condition hints)
const looksLikeNaturalLanguage = (query: string): boolean => {
	const nlPatterns = [
		/under\s+\d+/i,           // "under 50000"
		/below\s+\d+/i,           // "below 100k"
		/less than\s+\d+/i,       // "less than 200000"
		/cheap/i,                  // "cheap"
		/affordable/i,             // "affordable"
		/new\s+condition/i,        // "new condition"
		/like\s+new/i,             // "like new"
		/good\s+condition/i,       // "good condition"
		/VND|đ|dong/i,             // Currency references
		/mystery|thriller|romance|fantasy|sci-?fi/i, // Genre hints
	]
	return nlPatterns.some(pattern => pattern.test(query))
}

function SearchPageContent() {
	const searchParams = useSearchParams()
	const [showFilters, setShowFilters] = useState(false)
	const [searchText, setSearchText] = useState('')
	const [selectedCategory, setSelectedCategory] = useState<number | undefined>()
	const [selectedConditions, setSelectedConditions] = useState<string[]>([])
	const [aiParsingEnabled, setAiParsingEnabled] = useState(true)
	const [sortOption, setSortOption] = useState<SortOption>('newest')

	const { data: categories = [] } = useCategories()

	// P5 #165: Debounce 300ms for consistency with SearchBar autocomplete
	const debouncedSearchText = useDebounce(searchText, 300)
	
	// AI-powered natural language search parsing
	// Only trigger AI parsing if query looks like natural language (has price/condition hints)
	const shouldParseWithAI = aiParsingEnabled && 
		debouncedSearchText.length > 5 && 
		looksLikeNaturalLanguage(debouncedSearchText)
	
	const { 
		data: aiFilters, 
		isLoading: isAiParsing,
		isSuccess: aiParseSuccess,
	} = useSearchParse(shouldParseWithAI ? debouncedSearchText : '')
	
	// Track if we applied AI filters (for visual indicator)
	const [appliedAiFilters, setAppliedAiFilters] = useState<string[]>([])
	// Track the query we last applied AI filters for (prevent re-applying)
	const [lastAiParsedQuery, setLastAiParsedQuery] = useState('')
	
	// Apply AI-extracted filters when they arrive
	useEffect(() => {
		if (!aiFilters || !aiParseSuccess) {
			if (appliedAiFilters.length > 0) {
				setAppliedAiFilters([])
			}
			return
		}
		
		// Don't re-apply filters for the same query
		if (lastAiParsedQuery === debouncedSearchText) {
			return
		}
		
		const applied: string[] = []
		
		// Apply category if AI detected one
		if (aiFilters.categories && aiFilters.categories.length > 0) {
			const aiCategory = aiFilters.categories[0].toLowerCase()
			const matchedCategory = categories.find(
				cat => cat.slug?.toLowerCase() === aiCategory ||
				       cat.name.toLowerCase().includes(aiCategory)
			)
			if (matchedCategory) {
				setSelectedCategory(matchedCategory.id)
				applied.push(`category: ${matchedCategory.name}`)
			}
		}
		
		// Apply max price filter if AI detected one (now with backend support!)
		if (aiFilters.maxPrice) {
			applied.push(`max ${aiFilters.maxPrice.toLocaleString()}đ`)
		}
		
		// Apply condition if AI detected one
		if (aiFilters.condition) {
			const normalizedCondition = aiFilters.condition.toUpperCase()
			setSelectedConditions([normalizedCondition])
			applied.push(`condition: ${aiFilters.condition}`)
		}
		
		if (applied.length > 0) {
			setAppliedAiFilters(applied)
			setLastAiParsedQuery(debouncedSearchText)
		}
	// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [aiFilters, aiParseSuccess, categories, debouncedSearchText])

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

	// Infinite scroll: pass query to API
	// Use AI-parsed searchTerms if available, otherwise use raw search text
	const effectiveSearchText = aiFilters?.searchTerms || debouncedSearchText
	
	const { 
		listings, 
		meta, 
		isLoading, 
		isFetching, 
		isFetchingNextPage,
		fetchNextPage,
		hasNextPage 
	} = useInfiniteListings({
		q: effectiveSearchText || undefined,
		categoryId: selectedCategory,
		// Pass condition filter to backend (supports single condition)
		condition: selectedConditions.length === 1 ? selectedConditions[0].toUpperCase() : undefined,
		// AI-extracted price filter (backend now supports minPrice/maxPrice)
		maxPrice: aiFilters?.maxPrice || undefined,
		...sortToParams(sortOption),
		size: 20, // Standard page size for search results
	})

	// Intersection observer for infinite scroll trigger
	const loadMoreRef = useIntersectionObserver(
		useCallback(() => {
			if (hasNextPage && !isFetchingNextPage) {
				fetchNextPage()
			}
		}, [hasNextPage, isFetchingNextPage, fetchNextPage]),
		{ enabled: hasNextPage && !isFetchingNextPage }
	)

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
						<div className='flex flex-col gap-1'>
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
							
							{/* AI Parsing Indicator */}
							{isAiParsing && (
								<div className='flex items-center gap-1.5 text-xs text-amber-600'>
									<Sparkles className='w-3 h-3 animate-pulse' />
									<span>AI is understanding your search...</span>
								</div>
							)}
							{appliedAiFilters.length > 0 && (
								<div className='flex items-center gap-1.5 text-xs text-emerald-600'>
									<Sparkles className='w-3 h-3' />
									<span>AI applied: {appliedAiFilters.join(', ')}</span>
									<button 
										onClick={() => {
											setAppliedAiFilters([])
											setAiParsingEnabled(false)
											setLastAiParsedQuery('')
											setSelectedConditions([])
											setSelectedCategory(undefined)
										}}
										className='ml-1 text-stone hover:text-burgundy underline'
									>
										clear
									</button>
								</div>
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
							
							{/* Infinite Scroll Sentinel */}
							{hasNextPage && (
								<div 
									ref={loadMoreRef}
									className='flex items-center justify-center py-8'
								>
									{isFetchingNextPage ? (
										<div className='flex items-center gap-2 text-stone'>
											<Loader2 className='w-5 h-5 animate-spin' />
											<span className='text-sm'>Loading more...</span>
										</div>
									) : (
										<span className='text-sm text-stone'>Scroll for more</span>
									)}
								</div>
							)}
							
							{/* End of Results */}
							{!hasNextPage && listings.length > 0 && (
								<div className='text-center py-8 text-sm text-stone'>
									Showing all {meta.totalItems} results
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
