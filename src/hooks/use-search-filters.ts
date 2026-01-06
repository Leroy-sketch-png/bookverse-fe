'use client'

import { Listing } from '@/lib/@types'
import debounce from 'lodash/debounce'
import { useCallback, useEffect, useMemo, useState } from 'react'

type UseSearchParams = {
	data: Listing[]
	debounceMs?: number
}

export function useSearchFilters({ data, debounceMs = 400 }: UseSearchParams) {
	/* -----------------------------
		SEARCH
	----------------------------- */
	const [searchInput, setSearchInput] = useState('')
	const [keyword, setKeyword] = useState('')

	/* -----------------------------
		FILTER / SORT
	----------------------------- */
	const [activeFilters, setActiveFilters] = useState<string[]>([])
	const [sortBy, setSortBy] = useState('Best Match')

	/* -----------------------------
		DEBOUNCE
	----------------------------- */
	const debouncedSetKeyword = useMemo(
		() =>
			debounce((value: string) => {
				setKeyword(value)
			}, debounceMs),
		[debounceMs],
	)

	useEffect(() => {
		debouncedSetKeyword(searchInput)
		return () => debouncedSetKeyword.cancel()
	}, [searchInput, debouncedSetKeyword])

	/* -----------------------------
		FILTER HANDLERS
	----------------------------- */
	const toggleFilter = useCallback((filter: string) => {
		setActiveFilters(prev =>
			prev.includes(filter)
				? prev.filter(f => f !== filter)
				: [...prev, filter],
		)
	}, [])

	const clearFilter = useCallback((filter: string) => {
		setActiveFilters(prev => prev.filter(f => f !== filter))
	}, [])

	const clearAllFilters = useCallback(() => {
		setActiveFilters([])
	}, [])

	/* -----------------------------
		MAIN LOGIC
	----------------------------- */
	const result = useMemo(() => {
		let listings = [...data]

		/* 🔍 SEARCH */
		if (keyword.trim()) {
			const q = keyword.toLowerCase()

			listings = listings.filter(listing =>
				[
					listing.book.title,
					listing.seller.name,
					...listing.book.authors.map(a => a.name),
					listing.category.name,
				].some(field => field.toLowerCase().includes(q)),
			)
		}

		/* 🏷 FILTERS */
		if (activeFilters.includes('On Sale')) {
			// On sale = originalPrice exists and is higher than finalPrice
			listings = listings.filter(
				listing =>
					listing.originalPrice && listing.originalPrice > listing.finalPrice,
			)
		}

		if (activeFilters.includes('Top Rated')) {
			listings = listings.filter(listing => listing.seller.rating >= 4.5)
		}

		if (activeFilters.includes('Pro Seller')) {
			listings = listings.filter(listing => listing.seller.isPro)
		}

		/* 🔀 SORT */
		switch (sortBy) {
			case 'Price: Low to High':
				listings.sort((a, b) => a.finalPrice - b.finalPrice)
				break

			case 'Price: High to Low':
				listings.sort((a, b) => b.finalPrice - a.finalPrice)
				break

			case 'Highest Rated':
				listings.sort((a, b) => b.seller.rating - a.seller.rating)
				break

			case 'Newest':
				// Sort by createdAt (listing creation date)
				listings.sort(
					(a, b) =>
						new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
				)
				break

			default:
				// Best Match → keep backend/mock order
				break
		}

		return listings
	}, [data, keyword, activeFilters, sortBy])

	return {
		/* Search */
		searchInput,
		setSearchInput,

		/* Result */
		result,
		total: result.length,

		/* Filters */
		activeFilters,
		toggleFilter,
		clearFilter,
		clearAllFilters,

		/* Sort */
		sortBy,
		setSortBy,
	}
}
