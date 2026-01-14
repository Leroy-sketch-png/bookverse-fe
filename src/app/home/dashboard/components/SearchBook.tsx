'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Search, X } from 'lucide-react'
import routes from '@/configs/routes'

const SearchBar = () => {
	const [searchQuery, setSearchQuery] = useState('')
	const router = useRouter()

	const handleSearch = (e: React.FormEvent) => {
		e.preventDefault()
		if (searchQuery.trim()) {
			// Navigate to search page with query
			router.push(`${routes.search}?q=${encodeURIComponent(searchQuery.trim())}`)
		}
	}

	const clearSearch = () => {
		setSearchQuery('')
	}

	return (
		<form onSubmit={handleSearch} className='relative w-full max-w-md'>
			<div className='relative'>
				<Search className='absolute left-3 top-1/2 transform -translate-y-1/2 text-stone w-4 h-4' />
				<input
					type='text'
					value={searchQuery}
					onChange={e => setSearchQuery(e.target.value)}
					placeholder='Search by title, author, or ISBN...'
					className='w-full pl-10 pr-10 py-2.5 bg-white border border-stone rounded-xl text-charcoal placeholder-parchment0 text-sm'
				/>
				{searchQuery && (
					<button
						type='button'
						onClick={clearSearch}
						className='absolute right-3 top-1/2 transform -translate-y-1/2 text-stone hover:text-walnut transition-colors'
					>
						<X className='w-4 h-4' />
					</button>
				)}
			</div>
		</form>
	)
}

export default SearchBar
