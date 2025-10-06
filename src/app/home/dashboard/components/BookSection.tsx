'use client'

import Loading from '@/components/ui/loading'

interface BookSectionProps {
	title: string
	books: any[]
	loading: boolean
}

const BookSection = ({ title, books, loading }: BookSectionProps) => (
	<section>
		<h3 className='font-semibold mb-2 flex items-center gap-1'>{title}</h3>
		{loading ? (
			<div className='flex justify-center py-4'>
				<Loading />
			</div>
		) : (
			<div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'>
				{books.slice(0, 4).map(book => (
					<div key={book.id} className='space-y-1'>
						<img
							alt={book.title}
							src={book.coverImage || '/default-book-cover.jpg'}
							className='rounded-lg w-full h-44 object-cover shadow-sm'
						/>
						<p className='text-sm font-medium truncate'>{book.title}</p>
						<p className='text-red-500 text-sm font-semibold'>${book.price}</p>
					</div>
				))}
			</div>
		)}
	</section>
)

export default BookSection
