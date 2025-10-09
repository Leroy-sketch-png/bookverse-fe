'use client'

import { useState } from 'react'
import { Search, Camera, Barcode } from 'lucide-react'

const quickCategories = [
	{ name: 'Fiction', count: '2,847 books' },
	{ name: 'Non-fiction', count: '1,932 books' },
	{ name: 'Textbooks', count: '356 books' },
	{ name: 'Vietnamese', count: '1,268 books' },
]

const trendingSearches = [
	'psychology',
	'sapiens',
	'atomic habits',
	'tôi thấy hoa vàng',
	'harry potter',
	'self-help',
]

const aiSuggestions = [
	{ title: 'The Kite Runner', price: '$14.99' },
	{ title: 'THE SUBTLE ART OF NOT GIVING A F*CK', price: '$20.99' },
	{ title: 'The Art of', price: '$14.99' },
]

const SearchPage = () => {
	const [searchQuery, setSearchQuery] = useState('')

	return (
		<div className='min-h-screen bg-gray-50'>
			<div className='container mx-auto px-4 py-8 max-w-6xl'>
				<div className='text-center mb-8'>
					<h1 className='text-3xl font-bold text-gray-900 mb-3'>
						Find Your Next Great Read
					</h1>
					<p className='text-lg text-gray-600'>
						Search books, authors, ISBN, ...
					</p>
				</div>

				<div className='bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8'>
					<div className='relative max-w-2xl mx-auto mb-6'>
						<div className='relative flex items-center'>
							<Search className='absolute left-4 text-gray-400 w-5 h-5' />
							<input
								type='text'
								placeholder='Search books, authors, ISBN, ...'
								value={searchQuery}
								onChange={e => setSearchQuery(e.target.value)}
								className='w-full pl-12 pr-4 py-4 text-base border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent'
							/>
						</div>
					</div>

					<div className='flex justify-center gap-4 max-w-md mx-auto'>
						<button className='flex items-center justify-center gap-3 px-6 py-3 border-2 border-dashed border-gray-300 rounded-xl hover:border-gray-400 transition-colors'>
							<Camera className='w-5 h-5 text-gray-500' />
							<span className='text-gray-700 font-medium'>Photo Search</span>
						</button>
						<button className='flex items-center justify-center gap-3 px-6 py-3 border-2 border-dashed border-gray-300 rounded-xl hover:border-gray-400 transition-colors'>
							<Barcode className='w-5 h-5 text-gray-500' />
							<span className='text-gray-700 font-medium'>Scan Barcode</span>
						</button>
					</div>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>
					<div className='lg:col-span-1'>
						<div className='bg-white rounded-2xl shadow-sm border border-gray-200 p-6'>
							<h2 className='text-xl font-semibold text-gray-900 mb-4'>
								Quick Categories
							</h2>
							<div className='space-y-3'>
								{quickCategories.map((category, index) => (
									<div
										key={index}
										className='p-4 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors cursor-pointer group'
									>
										<h3 className='font-semibold text-gray-900 group-hover:text-blue-700'>
											{category.name}
										</h3>
										<p className='text-sm text-gray-500 mt-1'>
											{category.count}
										</p>
									</div>
								))}
							</div>
						</div>
					</div>

					<div className='lg:col-span-2 space-y-8'>
						<div className='bg-white rounded-2xl shadow-sm border border-gray-200 p-6'>
							<h2 className='text-xl font-semibold text-gray-900 mb-4'>
								Trending Searches
							</h2>
							<div className='flex flex-wrap gap-3'>
								{trendingSearches.map((search, index) => (
									<button
										key={index}
										className='px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700 hover:bg-gray-200 transition-colors'
									>
										{search}
									</button>
								))}
							</div>
						</div>

						<div className='bg-white rounded-2xl shadow-sm border border-gray-200 p-6'>
							<div className='flex items-center justify-between mb-4'>
								<div>
									<h2 className='text-xl font-semibold text-gray-900'>
										AI Suggestions for You
									</h2>
									<p className='text-sm text-gray-500 mt-1'>
										Based on your recent activity
									</p>
								</div>
							</div>
							<div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
								{aiSuggestions.map((book, index) => (
									<div
										key={index}
										className='p-4 rounded-xl border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group'
									>
										<h3 className='font-semibold text-gray-900 group-hover:text-blue-600 mb-2'>
											{book.title}
										</h3>
										<p className='text-red-500 font-bold text-lg'>
											{book.price}
										</p>
									</div>
								))}
							</div>
						</div>

						<div className='bg-white rounded-2xl shadow-sm border border-gray-200 p-6'>
							<h2 className='text-xl font-semibold text-gray-900 mb-4'>
								Recent Searches
							</h2>
							<div className='text-center py-8'>
								<p className='text-gray-500'>No recent searches</p>
							</div>
						</div>
					</div>
				</div>

				{/* Search Button for Mobile */}
				<div className='lg:hidden fixed bottom-6 left-4 right-4'>
					<button className='w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg hover:bg-blue-700 transition-colors shadow-lg'>
						Search
					</button>
				</div>
			</div>
		</div>
	)
}

export default SearchPage
