'use client'

import Link from 'next/link'
import Loading from '@/components/ui/loading'

interface BookSectionProps {
	title: string
	books: any[]
	loading: boolean
}

const BookSection = ({ title, books, loading }: BookSectionProps) => {
	// Dữ liệu mẫu (chỉ dùng khi API chưa có data)
	const dummyBooks = [
		{
			id: 1,
			title: 'Clean Code',
			price: 25.99,
			image: '/images/logo.png',
		},
		{
			id: 2,
			title: 'Atomic Habits',
			price: 19.99,
			image: '/images/logo.png',
		},
		{
			id: 3,
			title: 'The Pragmatic Programmer',
			price: 29.99,
			image: '/images/logo.png',
		},
		{
			id: 4,
			title: 'Refactoring',
			price: 22.49,
			image: '/images/logo.png',
		},
	]

	const displayBooks = books?.length ? books : dummyBooks

	return (
		<section>
			<h3 className='font-semibold mb-2 flex items-center gap-1'>{title}</h3>
			{loading ? (
				<div className='flex justify-center py-4'>
					<Loading />
				</div>
			) : (
				<div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'>
					{displayBooks.slice(0, 4).map(book => (
						<Link
							key={book.id}
							href={`/books/${book.id}`}
							className='space-y-1 hover:scale-105 transition-transform duration-200 block'
						>
							<img
								alt={book.title}
								src={book.image || '/images/logo.png'}
								className='rounded-lg w-full h-44 object-cover shadow-sm'
							/>
							<p className='text-sm font-medium truncate'>{book.title}</p>
							<p className='text-red-500 text-sm font-semibold'>
								${book.price}
							</p>
						</Link>
					))}
				</div>
			)}
		</section>
	)
}

export default BookSection
