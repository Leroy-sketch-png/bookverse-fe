'use client'

import BookSlider from '@/app/home/dashboard/components/BookSlider'
import CategoryTabs from '@/app/home/dashboard/components/CategoryTabs'
import SearchBar from '@/components/SearchBar'
import { useBooks } from '@/hooks/useBooks'
import React from 'react'

const AvailableBooks = () => {
	const { books } = useBooks()

	return (
		<section className='relative w-full md:mt-14 mt-8 mb-10'>
			<div
				className='mb-5 flex md:justify-between md:items-center
			md:flex-row flex-col gap-4'
			>
				<div className='relative'>
					<h2 className='text-2xl font-bold text-slate-800 tracking-tight'>
						Available Books
					</h2>
					<p className='mt-1 text-sm text-slate-500 max-w-xl'>
						Browse our collection of books currently in stock and ready for you
						to explore.
					</p>
				</div>

				<button
					className='text-sm w-fit font-medium text-indigo-600 
	hover:text-indigo-700 cursor-pointer transition-colors 
	hover:bg-indigo-50 px-3 py-1.5 rounded-md'
				>
					See all →
				</button>
			</div>

			{/* Toolbar */}
			<div
				className='
          flex flex-col gap-3
          md:flex-row md:items-center md:justify-between
          bg-slate-50
          border border-slate-100
          rounded-xl
          px-4 py-3
        '
			>
				<CategoryTabs />
				<SearchBar />
			</div>

			<BookSlider books={books} />
		</section>
	)
}

export default AvailableBooks
