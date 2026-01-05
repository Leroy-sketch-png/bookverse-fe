'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

const BLOGS_PER_PAGE = 3

const blogPosts = [
	{
		id: 1,
		title: 'Build a Consistent Reading Habit',
		excerpt: 'Simple strategies to help you read more every day.',
		date: 'Mar 15, 2024',
	},
	{
		id: 2,
		title: 'Digital vs Print: What Readers Prefer',
		excerpt: 'Exploring modern reading habits in the digital age.',
		date: 'Mar 12, 2024',
	},
	{
		id: 3,
		title: '10 Must-Read Books for Entrepreneurs',
		excerpt: 'A curated list for founders and business leaders.',
		date: 'Mar 10, 2024',
	},
	{
		id: 4,
		title: 'How Reading Improves Focus',
		excerpt: 'Why reading books can boost concentration and mental clarity.',
		date: 'Mar 8, 2024',
	},
	{
		id: 5,
		title: 'Best Fiction Books of the Year',
		excerpt: 'Our top fiction picks every book lover should read.',
		date: 'Mar 6, 2024',
	},
	{
		id: 6,
		title: 'Audiobooks: Are They Worth It?',
		excerpt: 'Comparing audiobooks and traditional reading experiences.',
		date: 'Mar 4, 2024',
	},
	{
		id: 7,
		title: 'Reading Before Bed: Good or Bad?',
		excerpt: 'How nighttime reading affects sleep quality.',
		date: 'Mar 2, 2024',
	},
	{
		id: 8,
		title: 'Books That Changed Our Thinking',
		excerpt: 'Stories and ideas that left a lasting impact.',
		date: 'Feb 28, 2024',
	},
]

export default function BlogPage() {
	const router = useRouter()
	const [currentPage, setCurrentPage] = useState(1)

	const totalPages = Math.ceil(blogPosts.length / BLOGS_PER_PAGE)
	const startIndex = (currentPage - 1) * BLOGS_PER_PAGE
	const currentBlogs = blogPosts.slice(startIndex, startIndex + BLOGS_PER_PAGE)

	return (
		<main className='min-h-screen bg-gray-50'>
			{/* Header */}
			{/* Header */}
			<section className='py-16 px-4 md:px-6 bg-white border-b'>
				<div className='max-w-6xl mx-auto relative'>
					{/* 🔙 Back button */}
					<button
						onClick={() => router.back()}
						className='absolute left-0 top-1/2 -translate-y-1/2
			text-sm text-gray-600 hover:text-indigo-600
			font-medium flex items-center gap-1'
					>
						← Back
					</button>

					{/* Title */}
					<div className='text-center'>
						<h1 className='text-4xl md:text-5xl font-bold text-gray-900 mb-4'>
							BookVerse <span className='text-indigo-600'>Blog</span>
						</h1>
						<p className='text-gray-600 max-w-2xl mx-auto'>
							Reading tips, book lists, and insights from the BookVerse
							community.
						</p>
					</div>
				</div>
			</section>

			{/* Blog list */}
			<section className='py-12 px-4 md:px-6'>
				<div className='max-w-6xl mx-auto'>
					<div className='grid md:grid-cols-3 gap-6'>
						{currentBlogs.map(post => (
							<article
								key={post.id}
								onClick={() => router.push(`/blogs/${post.id}`)}
								className='bg-white rounded-xl border p-6 cursor-pointer
								hover:shadow-md transition'
							>
								<div className='text-sm text-gray-500 mb-2'>{post.date}</div>
								<h2 className='text-lg font-semibold text-gray-900 mb-2'>
									{post.title}
								</h2>
								<p className='text-gray-600 text-sm mb-4'>{post.excerpt}</p>
								<span className='text-indigo-600 text-sm font-medium'>
									Read more →
								</span>
							</article>
						))}
					</div>

					{/* Pagination */}
					<div className='flex justify-center items-center gap-2 mt-12'>
						<button
							disabled={currentPage === 1}
							onClick={() => setCurrentPage(p => p - 1)}
							className='px-3 py-1 rounded border text-sm
							disabled:opacity-40 disabled:cursor-not-allowed'
						>
							Prev
						</button>

						{Array.from({ length: totalPages }).map((_, index) => {
							const page = index + 1
							return (
								<button
									key={page}
									onClick={() => setCurrentPage(page)}
									className={`px-3 py-1 rounded text-sm border
									${
										currentPage === page
											? 'bg-indigo-600 text-white border-indigo-600'
											: 'hover:bg-gray-100'
									}`}
								>
									{page}
								</button>
							)
						})}

						<button
							disabled={currentPage === totalPages}
							onClick={() => setCurrentPage(p => p + 1)}
							className='px-3 py-1 rounded border text-sm
							disabled:opacity-40 disabled:cursor-not-allowed'
						>
							Next
						</button>
					</div>
				</div>
			</section>
		</main>
	)
}
