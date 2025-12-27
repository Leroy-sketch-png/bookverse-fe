'use client'

import { Book } from '@/lib/@types'
import debounce from 'lodash/debounce'
import { useCallback, useEffect, useMemo, useState } from 'react'

type UseSearchParams = {
	data: Book[]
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
		let books = [...data]

		/* 🔍 SEARCH */
		if (keyword.trim()) {
			const q = keyword.toLowerCase()

			books = books.filter(b =>
				[
					b.title,
					b.seller.displayName,
					...b.authors.map(a => a.name),
					...b.categories.map(c => c.name),
				].some(field => field.toLowerCase().includes(q)),
			)
		}

		/* 🏷 FILTERS */
		if (activeFilters.includes('On Sale')) {
			books = books.filter(b => Boolean(b.discount))
		}

		if (activeFilters.includes('Top Rated')) {
			books = books.filter(b => b.seller.stats.averageRating >= 4.5)
		}

		if (activeFilters.includes('Pro Seller')) {
			books = books.filter(b => b.seller.isProSeller)
		}

		/* 🔀 SORT */
		switch (sortBy) {
			case 'Price: Low to High':
				books.sort((a, b) => a.finalPrice - b.finalPrice)
				break

			case 'Price: High to Low':
				books.sort((a, b) => b.finalPrice - a.finalPrice)
				break

			case 'Highest Rated':
				books.sort(
					(a, b) => b.seller.stats.averageRating - a.seller.stats.averageRating,
				)
				break

			case 'Newest':
				books.sort(
					(a, b) =>
						new Date(b.publicationDate).getTime() -
						new Date(a.publicationDate).getTime(),
				)
				break

			default:
				// Best Match → giữ nguyên thứ tự backend / mock
				break
		}

		return books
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
