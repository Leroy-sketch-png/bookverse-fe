'use client'

import BookSlider from '@/app/home/dashboard/components/BookSlider'
import CategoryTabs from '@/app/home/dashboard/components/CategoryTabs'
import SearchBar from '@/components/SearchBar'
import { useBooks } from '@/hooks/use-books'
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

const AvailableBooks = () => {
	const router = useRouter()

	const [searchText, setSearchText] = useState<string>('')
	const [selectedCategory, setSelectedCategory] = useState<number | undefined>(
		undefined,
	)

	const { books: apiBooks, loading } = useBooks({
		q: searchText || undefined,
		category_id: selectedCategory,
		page: 0,
		limit: 20,
	})

	return (
		<section className='relative w-full md:mt-14 mt-8 mb-10'>
			<div className='mb-5 flex md:justify-between md:items-center md:flex-row flex-col gap-4'>
				<div>
					<h2 className='text-2xl font-bold text-slate-800 tracking-tight'>
						Available Books
					</h2>
					<p className='mt-1 text-sm text-slate-500 max-w-xl'>
						Browse our collection of books currently in stock and ready for you
						to explore.
					</p>
				</div>

				<button
					className='text-sm w-fit font-medium text-indigo-600 hover:text-indigo-700
					transition-colors hover:bg-indigo-50 px-3 py-1.5 rounded-md'
					onClick={() => router.push('/home/dashboard/search')}
				>
					See all →
				</button>
			</div>

			<div className='flex flex-col gap-3 md:flex-row md:items-center md:justify-between bg-slate-50 border border-slate-100 rounded-xl px-4 py-3'>
				<CategoryTabs setSelectedCatrgory={setSelectedCategory} />
				<SearchBar searchText={searchText} setSearchText={setSearchText} />
			</div>

			<BookSlider books={apiBooks} />
		</section>
	)
}

export default AvailableBooks
