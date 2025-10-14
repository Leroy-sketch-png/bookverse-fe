'use client'

import { Barcode, Camera, Search } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

const quickCategories = [
	{ name: 'Fiction', count: '2,847 books', color: 'bg-indigo-200' },
	{ name: 'Non-fiction', count: '1,932 books', color: 'bg-amber-200' },
	{ name: 'Textbooks', count: '856 books', color: 'bg-emerald-200' },
	{ name: 'Vietnamese', count: '1,268 books', color: 'bg-teal-200' },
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
	{
		title: 'The Kite Runner',
		price: '$14.99',
		img: 'https://m.media-amazon.com/images/I/81WcnNQ-TBL._AC_UF894,1000_QL80_.jpg',
	},
	{
		title: 'The Subtle Art Of Not Giving A F*ck',
		price: '$20.99',
		img: 'https://m.media-amazon.com/images/I/71tbalAHYCL.jpg',
	},
	{
		title: 'The Art of War',
		price: '$14.99',
		img: 'https://m.media-amazon.com/images/I/81WcnNQ-TBL._AC_UF894,1000_QL80_.jpg',
	},
]

export default function SearchPage() {
	const [searchQuery, setSearchQuery] = useState('')

	return (
		<div className='min-h-screen bg-gray-50 pb-24 px-4 md:px-8'>
			<div className='pt-8 text-center'>
				<h1 className='text-2xl md:text-3xl font-bold text-gray-900'>
					Find Your Next Great Read
				</h1>
			</div>

			<div className='mt-6 max-w-xl mx-auto relative'>
				<Search className='absolute left-4 top-3.5 text-gray-400 w-5 h-5' />
				<input
					type='text'
					placeholder='Search books, authors, ISBN, ...'
					value={searchQuery}
					onChange={e => setSearchQuery(e.target.value)}
					className='w-full pl-12 pr-4 py-3 text-base bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm'
				/>
			</div>

			<div className='flex justify-center gap-3 mt-4'>
				<button className='flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-cyan-100 hover:bg-cyan-200 transition'>
					<Camera className='w-4 h-4 text-gray-700' />
					<span className='text-gray-700 text-sm font-medium'>
						Photo Search
					</span>
				</button>
				<button className='flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg bg-cyan-100 hover:bg-cyan-200 transition'>
					<Barcode className='w-4 h-4 text-gray-700' />
					<span className='text-gray-700 text-sm font-medium'>
						Scan Barcode
					</span>
				</button>
			</div>

			<div className='mt-8'>
				<h2 className='text-lg font-semibold text-gray-900 mb-3'>
					Quick Categories
				</h2>
				<div className='grid grid-cols-2 gap-4'>
					{quickCategories.map((cat, i) => (
						<div
							key={i}
							className={`${cat.color} p-4 rounded-xl text-center shadow-sm cursor-pointer hover:scale-[1.02] transition`}
						>
							<p className='font-semibold text-gray-800'>{cat.name}</p>
							<p className='text-xs text-gray-600 mt-1'>{cat.count}</p>
						</div>
					))}
				</div>
			</div>

			<div className='mt-8'>
				<h2 className='text-lg font-semibold text-gray-900 mb-3 flex items-center gap-1'>
					🔥 Trending Searches
				</h2>
				<div className='flex flex-wrap gap-2'>
					{trendingSearches.map((item, index) => (
						<button
							key={index}
							className='px-4 py-2 bg-gray-100 rounded-full text-sm text-gray-700 hover:bg-gray-200 transition'
						>
							{item}
						</button>
					))}
				</div>
			</div>

			<div className='mt-8'>
				<h2 className='text-lg font-semibold text-gray-900 mb-2'>
					AI Suggestions for You
				</h2>
				<p className='text-sm text-gray-500 mb-4'>
					Based on your recent activity
				</p>
				<div className='grid grid-cols-2 sm:grid-cols-3 gap-4'>
					{aiSuggestions.map((book, index) => (
						<div
							key={index}
							className='bg-white rounded-xl shadow-sm p-3 hover:shadow-md transition cursor-pointer'
						>
							<Image
								src={book.img}
								alt={book.title}
								className='w-full h-44 object-cover rounded-lg mb-3'
								width={200}
								height={200}
							/>
							<h3 className='text-sm font-semibold text-gray-900 line-clamp-2 mb-1'>
								{book.title}
							</h3>
							<p className='text-red-500 font-bold text-sm'>{book.price}</p>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}
