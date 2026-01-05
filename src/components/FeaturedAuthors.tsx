// FeaturedAuthors.tsx
'use client'

import AuthorsList from '@/app/home/dashboard/components/AuthorsList'
import { Input } from '@/components/ui/input'
import { useAuthors } from '@/hooks/use-authors'
import { Search, User, Loader2 } from 'lucide-react'
import { useState, useMemo } from 'react'

const FeaturedAuthors = () => {
	const [searchText, setSearchText] = useState<string>('')
	const { authors, loading } = useAuthors(true)

	// Filter authors by search text (client-side for responsiveness)
	const filteredAuthors = useMemo(() => {
		if (!searchText) return authors
		return authors.filter(author =>
			author.name.toLowerCase().includes(searchText.toLowerCase()),
		)
	}, [searchText, authors])

	return (
		<div className='relative flex flex-col md:mt-5 mt-16'>
			<div
				className='flex md:items-end md:justify-between gap-4 
			md:flex-row flex-col md:mb-5 mb-4'
			>
				<div className='flex flex-col'>
					<h2 className='text-xl font-bold text-slate-800'>Featured Authors</h2>
					<p className='text-sm text-slate-600'>
						Discover inspiring authors and follow them for their newest
						releases.
					</p>
				</div>

				<div className='relative w-72 max-w-full'>
					<Search className='absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400' />

					<Input
						value={searchText}
						onChange={e => setSearchText(e.target.value)}
						placeholder='Search authors name...'
						className='
          pl-9 pr-4 h-10
          rounded-full
          border border-slate-200
          bg-white
          text-sm
          placeholder:text-slate-400
          focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500
          transition
        '
					/>
				</div>
			</div>

			{/* Loading state */}
			{loading ? (
				<div className='flex flex-col items-center justify-center py-20 text-gray-500'>
					<Loader2 className='w-8 h-8 animate-spin mb-2' />
					<p className='text-sm'>Loading authors...</p>
				</div>
			) : filteredAuthors.length === 0 ? (
				<div className='flex flex-col items-center justify-center py-20 text-gray-500'>
					<User className='w-12 h-12 mb-2' />
					<p className='text-sm'>No authors found</p>
				</div>
			) : (
				<AuthorsList authors={filteredAuthors} />
			)}
		</div>
	)
}

export default FeaturedAuthors
