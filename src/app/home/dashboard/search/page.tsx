'use client'

import { useState } from 'react'
import { Search, Filter, X, Camera, Barcode } from 'lucide-react'
import Image from 'next/image'

const quickCategories = [
	{
		name: 'Fiction',
		count: '2,847 books',
		color: 'from-indigo-400 to-indigo-200',
	},
	{
		name: 'Non-fiction',
		count: '1,932 books',
		color: 'from-amber-400 to-amber-200',
	},
	{
		name: 'Textbooks',
		count: '856 books',
		color: 'from-emerald-400 to-emerald-200',
	},
	{
		name: 'Vietnamese',
		count: '1,268 books',
		color: 'from-cyan-400 to-cyan-200',
	},
]

const filters = {
	Category: ['Fiction', 'Non-fiction', 'Textbooks', 'Vietnamese'],
	Condition: ['New', 'Used', 'Like New'],
	Price: ['Under $10', '$10 - $20', '$20 - $50', 'Above $50'],
}

const sortOptions = [
	'Best Match',
	'Price: Low to High',
	'Price: High to Low',
	'Newest Listings',
]

const aiSuggestions = [
	{
		title: 'The Kite Runner',
		price: '$14.99',
		img: 'https://m.media-amazon.com/images/I/81WcnNQ-TBL._AC_UF894,1000_QL80_.jpg',
	},
	{
		title: 'Atomic Habits',
		price: '$19.99',
		img: 'https://m.media-amazon.com/images/I/91bYsX41DVL.jpg',
	},
	{
		title: 'Sapiens',
		price: '$22.99',
		img: 'https://m.media-amazon.com/images/I/713jIoMO3UL.jpg',
	},
	{
		title: 'The Art of War',
		price: '$11.99',
		img: 'https://m.media-amazon.com/images/I/81WcnNQ-TBL._AC_UF894,1000_QL80_.jpg',
	},
]

export default function SearchPage() {
	const [searchQuery, setSearchQuery] = useState('')
	const [activeFilters, setActiveFilters] = useState<string[]>([])
	const [sortBy, setSortBy] = useState(sortOptions[0])
	const [showFilters, setShowFilters] = useState(false)

	const toggleFilter = (filter: string) => {
		setActiveFilters(prev =>
			prev.includes(filter)
				? prev.filter(f => f !== filter)
				: [...prev, filter],
		)
	}

	const clearFilter = (filter: string) => {
		setActiveFilters(prev => prev.filter(f => f !== filter))
	}

	return (
		<div className='min-h-screen bg-gradient-to-b from-cyan-50 to-white pb-24 px-4 md:px-8'>
			<div className='pt-10 text-center'>
				<h1 className='text-3xl font-extrabold text-gray-900'>
					Find Your Next Great Read
				</h1>
				<p className='text-gray-600 mt-2 text-sm md:text-base'>
					Explore books, authors, and genres you’ll love 📚✨
				</p>
			</div>

			<div className='flex justify-center gap-3 mt-5'>
				<button className='flex items-center gap-2 px-4 py-2 border border-cyan-200 rounded-xl bg-cyan-100 hover:bg-cyan-200 transition shadow-sm'>
					<Camera className='w-4 h-4 text-gray-700' />
					<span className='text-gray-700 text-sm font-medium'>
						Photo Search
					</span>
				</button>
				<button className='flex items-center gap-2 px-4 py-2 border border-cyan-200 rounded-xl bg-cyan-100 hover:bg-cyan-200 transition shadow-sm'>
					<Barcode className='w-4 h-4 text-gray-700' />
					<span className='text-gray-700 text-sm font-medium'>
						Scan Barcode
					</span>
				</button>
			</div>

			<div className='grid grid-cols-1 lg:grid-cols-4 gap-6 mt-10'>
				<aside
					className={`bg-white/80 backdrop-blur-sm rounded-2xl shadow-md p-5 h-fit sticky top-20 border border-gray-100 z-30 transition-all ${
						showFilters ? 'block' : 'hidden lg:block'
					}`}
				>
					<div className='flex justify-between items-center mb-4'>
						<h2 className='text-lg font-semibold text-gray-800 flex items-center gap-2'>
							<Filter className='w-4 h-4 text-gray-600' /> Filters
						</h2>
						<button
							className='lg:hidden text-sm text-cyan-600 font-semibold'
							onClick={() => setShowFilters(false)}
						>
							Close
						</button>
					</div>

					{Object.entries(filters).map(([group, options]) => (
						<div key={group} className='mb-5'>
							<h3 className='text-sm font-bold text-gray-700 mb-2 border-b border-gray-100 pb-1'>
								{group}
							</h3>
							<div className='space-y-2'>
								{options.map(option => (
									<label
										key={option}
										className='flex items-center gap-2 cursor-pointer text-sm text-gray-700 hover:text-cyan-600 transition'
									>
										<input
											type='checkbox'
											checked={activeFilters.includes(option)}
											onChange={() => toggleFilter(option)}
											className='accent-cyan-500'
										/>
										{option}
									</label>
								))}
							</div>
						</div>
					))}
				</aside>

				<section className='lg:col-span-3'>
					<div className='flex justify-between items-center mb-4'>
						<h2 className='text-lg font-semibold text-gray-900'>
							{aiSuggestions.length} results found
						</h2>
						<div className='flex items-center gap-3'>
							<button
								className='lg:hidden flex items-center gap-1 text-cyan-600 font-semibold'
								onClick={() => setShowFilters(true)}
							>
								<Filter className='w-4 h-4' /> Filter
							</button>
							<div className='flex items-center gap-2'>
								<span className='text-sm text-gray-600'>Sort by:</span>
								<select
									value={sortBy}
									onChange={e => setSortBy(e.target.value)}
									className='border border-gray-200 rounded-lg text-sm py-1.5 px-2.5 bg-white/80 backdrop-blur-sm focus:outline-none'
								>
									{sortOptions.map(opt => (
										<option key={opt}>{opt}</option>
									))}
								</select>
							</div>
						</div>
					</div>

					<div className='mt-3 mb-6 relative'>
						<Search className='absolute left-4 top-3.5 text-gray-400 w-5 h-5' />
						<input
							type='text'
							placeholder='Search books, authors, ISBN...'
							value={searchQuery}
							onChange={e => setSearchQuery(e.target.value)}
							className='w-full pl-12 pr-4 py-3 text-base bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-400 shadow-sm'
						/>
					</div>

					<div className='grid grid-cols-2 md:grid-cols-4 gap-4 mb-8'>
						{quickCategories.map((cat, i) => (
							<div
								key={i}
								className={`bg-gradient-to-br ${cat.color} p-4 rounded-2xl text-center shadow-md cursor-pointer hover:scale-[1.03] transition transform`}
							>
								<p className='font-semibold text-gray-800'>{cat.name}</p>
								<p className='text-xs text-gray-600 mt-1'>{cat.count}</p>
							</div>
						))}
					</div>

					{activeFilters.length > 0 && (
						<div className='bg-white/80 p-3 rounded-xl shadow-sm mb-4 flex flex-wrap gap-2 border border-gray-100'>
							{activeFilters.map(f => (
								<div
									key={f}
									className='bg-cyan-100 text-cyan-800 px-3 py-1 rounded-full flex items-center gap-2 text-sm'
								>
									{f}
									<button onClick={() => clearFilter(f)}>
										<X className='w-3 h-3' />
									</button>
								</div>
							))}
							<button
								onClick={() => setActiveFilters([])}
								className='ml-auto text-sm text-blue-600 font-medium hover:underline'
							>
								Clear all
							</button>
						</div>
					)}

					<div className='grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4'>
						{aiSuggestions.map((book, index) => (
							<div
								key={index}
								className='bg-white/80 backdrop-blur-sm rounded-2xl shadow-md p-3 hover:shadow-lg hover:-translate-y-1 transition cursor-pointer'
							>
								<Image
									src={book.img}
									alt={book.title}
									className='w-full h-44 object-cover rounded-xl mb-3'
									width={200}
									height={200}
								/>
								<h3 className='text-sm font-semibold text-gray-900 line-clamp-2 mb-1'>
									{book.title}
								</h3>
								<p className='text-cyan-600 font-bold text-sm'>{book.price}</p>
							</div>
						))}
					</div>
				</section>
			</div>
		</div>
	)
}
