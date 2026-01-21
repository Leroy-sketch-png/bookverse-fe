'use client'

import { Input } from '@/components/ui/input'
import { getBooks } from '@/services/books'
import { Listing } from '@/lib/@types'
import { Search, Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import routes from '@/configs/routes'
import Image from 'next/image'
import React, { useState, useEffect, useRef, useCallback } from 'react'
import { DEFAULT_BOOK_COVER } from '@/lib/image-fallbacks'

interface SearchBarProps {
	searchText: string
	setSearchText: (searchText: string) => void
}

const SearchBar: React.FC<SearchBarProps> = ({ searchText, setSearchText }) => {
	const [open, setOpen] = useState(false)
	const [suggestions, setSuggestions] = useState<Listing[]>([])
	const [isLoading, setIsLoading] = useState(false)
	const debounceRef = useRef<NodeJS.Timeout | null>(null)
	const router = useRouter()

	// Debounced search for suggestions
	const fetchSuggestions = useCallback(async (query: string) => {
		if (!query || query.length < 2) {
			setSuggestions([])
			return
		}

		setIsLoading(true)
		try {
			const result = await getBooks({ q: query, limit: 5 })
			setSuggestions(result.data || [])
		} catch {
			setSuggestions([])
		} finally {
			setIsLoading(false)
		}
	}, [])

	useEffect(() => {
		if (debounceRef.current) {
			clearTimeout(debounceRef.current)
		}

		debounceRef.current = setTimeout(() => {
			fetchSuggestions(searchText)
		}, 300)

		return () => {
			if (debounceRef.current) {
				clearTimeout(debounceRef.current)
			}
		}
	}, [searchText, fetchSuggestions])

	const handleSuggestionClick = (listing: Listing) => {
		setOpen(false)
		router.push(routes.listings.detail(listing.id))
	}

	const handleKeyDown = (e: React.KeyboardEvent) => {
		if (e.key === 'Enter' && searchText.trim()) {
			setOpen(false)
			router.push(`${routes.search}?q=${encodeURIComponent(searchText.trim())}`)
		}
	}

	return (
		<div className='relative w-full lg:w-72 xl:w-88 max-w-full shrink'>
			<Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-stone' />

			<Input
				placeholder='Search by title, author, or ISBN...'
				onFocus={() => setOpen(true)}
				onBlur={() => setTimeout(() => setOpen(false), 150)}
				onKeyDown={handleKeyDown}
				value={searchText}
				onChange={e => setSearchText(e.target.value)}
				className='
          pl-9 pr-4 h-10
          rounded-full
          border border-linen
          bg-white
          text-sm
          placeholder:text-stone
          focus:border-burgundy focus:ring-1 focus:ring-burgundy
          transition
        '
			/>

			{open && searchText.length >= 2 && (
				<div
					className='
            absolute top-full mt-2 w-full
            rounded border border-linen
            bg-ivory shadow-literary-lg
            z-50
            overflow-hidden
          '
				>
					{isLoading ? (
						<div className='flex items-center justify-center py-4'>
							<Loader2 className='w-4 h-4 animate-spin text-stone' />
							<span className='ml-2 text-sm text-stone'>Searching...</span>
						</div>
					) : suggestions.length > 0 ? (
						<ul className='py-2 text-sm max-h-64 overflow-y-auto'>
							{suggestions.map(listing => (
								<li
									key={listing.id}
									className='px-4 py-2 hover:bg-parchment cursor-pointer flex items-center gap-3'
									onMouseDown={() => handleSuggestionClick(listing)}
								>
									<Image
										src={listing.book?.coverImage || listing.photos?.[0] || DEFAULT_BOOK_COVER}
										alt={listing.book?.title || 'Book'}
										width={32}
										height={40}
										className='w-8 h-10 object-cover rounded'
										onError={(e) => { e.currentTarget.src = DEFAULT_BOOK_COVER }}
									/>
									<div className='flex-1 min-w-0'>
										<p className='font-medium truncate'>{listing.book?.title}</p>
										<p className='text-xs text-stone truncate'>
											{listing.book?.authors?.map(a => a.name).join(', ')}
										</p>
									</div>
								</li>
							))}
						</ul>
					) : (
						<div className='py-4 text-center text-sm text-stone'>
							No books found for &quot;{searchText}&quot;
						</div>
					)}
				</div>
			)}
		</div>
	)
}

export default SearchBar
