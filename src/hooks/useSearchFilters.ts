'use client'

import { Book } from '@/app/home/dashboard/search/data/books'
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

		/* 🔍 Search */
		if (keyword.trim()) {
			const q = keyword.toLowerCase()
			books = books.filter(
				b =>
					b.title.toLowerCase().includes(q) ||
					b.author.toLowerCase().includes(q),
			)
		}

		/* 🏷 Filters */
		if (activeFilters.includes('On Sale')) {
			books = books.filter(b => b.discount)
		}

		if (activeFilters.includes('Top Rated')) {
			books = books.filter(b => b.rating >= 4.5)
		}

		/* 🔀 Sort */
		switch (sortBy) {
			case 'Price: Low to High':
				books.sort((a, b) => a.price - b.price)
				break

			case 'Price: High to Low':
				books.sort((a, b) => b.price - a.price)
				break

			case 'Newest Listings':
				books.reverse()
				break

			default:
				break
		}

		return books
	}, [data, keyword, activeFilters, sortBy])

	return {
		searchInput,
		setSearchInput,

		result,
		total: result.length,

		activeFilters,
		toggleFilter,
		clearFilter,
		clearAllFilters,

		sortBy,
		setSortBy,
	}
}
