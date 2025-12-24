'use client'
import WishlistCard from '@/app/home/dashboard/wishlist/components/WishlistCard'
import { Button } from '@/components/ui/button'
import { useState } from 'react'

export interface WishlistBook {
	id: string
	title: string
	author: string
	image: string
	price?: number
}

interface WishlistGridProps {
	books: WishlistBook[]
	onRemove?: (id: string) => void
	itemsPerPage?: number
}

const WishlistGrid = ({
	books,
	onRemove,
	itemsPerPage = 10,
}: WishlistGridProps) => {
	const [page, setPage] = useState(1)

	const totalPages = Math.ceil(books.length / itemsPerPage)
	const startIndex = (page - 1) * itemsPerPage
	const currentBooks = books.slice(startIndex, startIndex + itemsPerPage)

	return (
		<section>
			<div className='grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'>
				{currentBooks.map(book => (
					<WishlistCard key={book.id} book={book} onRemove={onRemove} />
				))}
			</div>

			{/* Pagination */}
			{totalPages > 1 && (
				<div className='mt-8 flex items-center justify-center gap-4'>
					<Button
						variant='outline'
						disabled={page === 1}
						onClick={() => setPage(p => p - 1)}
					>
						Previous
					</Button>

					<span className='text-sm text-slate-600'>
						Page {page} / {totalPages}
					</span>

					<Button
						variant='outline'
						disabled={page === totalPages}
						onClick={() => setPage(p => p + 1)}
					>
						Next
					</Button>
				</div>
			)}
		</section>
	)
}

export default WishlistGrid
