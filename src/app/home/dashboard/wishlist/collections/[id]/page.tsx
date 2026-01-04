'use client'

import BookCard from '@/app/home/dashboard/wishlist/components/BookCard'
import Loading from '@/components/ui/loading'
import { useGetCollectionOfWishlist } from '@/hooks/use-get-collection-of-wishlist'
import { useRemoveBookOfCollections } from '@/hooks/use-remove-book-of-collection'
import { Book } from '@/lib/@types'
import { mockBooks } from '@/mocks/data/mockData'
import { useUserStore } from '@/store'
import { BookOpen, ChevronLeft } from 'lucide-react'
import { useParams } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'react-toastify'

const PAGE_SIZE = 8

const CollectionDetailPage = () => {
	const params = useParams()
	const collectionId = params.id
	const [searchQuery, setSearchQuery] = useState<string>('')
	const [books, setBooks] = useState<Book[]>([])
	const [currentPage, setCurrentPage] = useState<number>(1)
	const { user } = useUserStore()
	const { data, isLoading } = useGetCollectionOfWishlist(
		user?.id ?? 0,
		Number(collectionId as unknown as number) ?? 0,
	)
	const { mutate, isPending } = useRemoveBookOfCollections()

	useEffect(() => {
		setBooks(data?.result?.books ?? mockBooks)
	}, [data, setBooks])

	const handleRemoveBook = (id: number) => {
		if (isPending) return

		mutate(
			{
				collectionId: collectionId as unknown as number,
				bookId: id,
			},
			{
				onSuccess: data => {
					if (data && data.result) {
						toast.success('Removed successfully!', {
							position: 'bottom-right',
						})
						setBooks(prevBooks => prevBooks.filter(book => book.id !== id))
					}
				},
			},
		)
	}

	const filteredBooks = useMemo(() => {
		if (!searchQuery) return books
		return books.filter(book =>
			book.title.toLowerCase().includes(searchQuery.toLowerCase()),
		)
	}, [books, searchQuery])

	const totalPages = Math.ceil(filteredBooks.length / PAGE_SIZE)
	const paginatedBooks = useMemo(() => {
		const start = (currentPage - 1) * PAGE_SIZE
		return filteredBooks.slice(start, start + PAGE_SIZE)
	}, [filteredBooks, currentPage])

	const handlePrev = () => {
		if (currentPage > 1) setCurrentPage(prev => prev - 1)
	}
	const handleNext = () => {
		if (currentPage < totalPages) setCurrentPage(prev => prev + 1)
	}

	if (isLoading) return <Loading />

	return (
		<div className='px-4 md:px-8 py-6'>
			<div className='mb-4'>
				<button
					onClick={() => window.history.back()}
					className='flex items-center gap-1 text-indigo-600 mb-4 hover:underline cursor-pointer'
				>
					<ChevronLeft size={16} />
					Back
				</button>
			</div>

			<div className='flex flex-col md:flex-row gap-3 md:mb-8 mb-6 items-start md:items-center justify-between'>
				<div className='flex-1'>
					<h1 className='text-2xl font-bold text-slate-800'>
						{data?.result.title || 'My Collection'}
					</h1>
					<p className='text-sm text-slate-500'>
						{data?.result?.description || 'A collection of your favorite books'}
					</p>
				</div>

				<div className='w-full md:w-1/3'>
					<input
						type='text'
						placeholder='Search books by name...'
						className='w-full rounded-xl border border-gray-300 px-4 py-2 text-sm 
                 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
						value={searchQuery}
						onChange={e => {
							setSearchQuery(e.target.value)
							setCurrentPage(1)
						}}
					/>
				</div>
			</div>

			{filteredBooks.length === 0 ? (
				<div className='flex flex-col items-center justify-center mt-12 text-gray-500'>
					<div className='flex items-center justify-center h-12 w-12 mb-2 rounded-full bg-indigo-100'>
						<BookOpen className='w-6 h-6 text-indigo-600' />
					</div>
					<p>No books match your search.</p>
				</div>
			) : (
				<>
					<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
						{paginatedBooks.map(book => (
							<BookCard
								book={book}
								key={book.id}
								onRemove={() => handleRemoveBook(book.id)}
							/>
						))}
					</div>

					{/* Pagination Controls */}
					<div className='flex justify-center items-center gap-4 mt-6'>
						<button
							onClick={handlePrev}
							disabled={currentPage === 1}
							className='px-4 py-2 rounded-lg border bg-white text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition'
						>
							Previous
						</button>
						<span className='text-sm'>
							Page {currentPage} of {totalPages}
						</span>
						<button
							onClick={handleNext}
							disabled={currentPage === totalPages}
							className='px-4 py-2 rounded-lg border bg-white text-sm font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-50 transition'
						>
							Next
						</button>
					</div>
				</>
			)}
		</div>
	)
}

export default CollectionDetailPage
