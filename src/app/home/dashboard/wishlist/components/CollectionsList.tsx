'use client'

import Modal from '@/components/Modal'
import { Button } from '@/components/ui/button'
import { useDeleteCollection } from '@/hooks/use-delete-collection'
import { useCollectionStore } from '@/store'
import { BookOpen, ChevronRight, Trash2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React, { useMemo, useState } from 'react'

const CollectionsList = () => {
	const router = useRouter()
	const [currentPage, setCurrentPage] = useState(1)
	const [searchQuery, setSearchQuery] = useState('')
	const [modalOpen, setModalOpen] = useState(false)
	const [selectedCollectionId, setSelectedCollectionId] = useState<
		string | null
	>(null)
	const { collections, removeCollection } = useCollectionStore()
	const { mutate, isPending } = useDeleteCollection()

	const pageSize = 4

	const filteredCollections = useMemo(() => {
		if (!searchQuery) return collections
		return collections.filter(c =>
			c.title.toLowerCase().includes(searchQuery.toLowerCase()),
		)
	}, [collections, searchQuery])

	const totalPages = Math.ceil(filteredCollections.length / pageSize)

	const paginatedCollections = filteredCollections.slice(
		(currentPage - 1) * pageSize,
		currentPage * pageSize,
	)

	React.useEffect(() => {
		setCurrentPage(1)
	}, [searchQuery])

	const handleDeleteClick = (collectionId: string) => {
		setSelectedCollectionId(collectionId)
		setModalOpen(true)
	}

	const handleConfirmDelete = () => {
		if (isPending || !selectedCollectionId?.trim()) return

		mutate(
			{
				collectionId: selectedCollectionId,
			},
			{
				onSuccess: data => {
					if (data && data.result) {
						removeCollection(selectedCollectionId)
						setModalOpen(false)
						setSelectedCollectionId(null)
					}
				},
			},
		)
	}

	return (
		<section className='flex flex-col relative'>
			{/* Header */}
			<div className='mb-6 flex flex-col md:flex-row md:justify-between md:items-center gap-4'>
				<div className='text-center md:text-left'>
					<h2 className='text-xl font-bold text-slate-800'>Your Collections</h2>
					<p className='text-sm text-slate-500'>
						Browse and manage your saved book collections.
					</p>
				</div>
				<div className='w-full md:w-1/3'>
					<input
						type='text'
						placeholder='Search collections...'
						className='w-full rounded-xl border border-gray-300 px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
						value={searchQuery}
						onChange={e => setSearchQuery(e.target.value)}
					/>
				</div>
			</div>

			{/* Collections Grid */}
			<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
				{paginatedCollections.length === 0 ? (
					<div className='col-span-full flex flex-col items-center justify-center text-gray-500 mt-6'>
						<div className='flex items-center justify-center h-12 w-12 mb-2 rounded-full bg-indigo-100'>
							<BookOpen className='w-6 h-6 text-indigo-600' />
						</div>
						<p>No collections match your search</p>
					</div>
				) : (
					paginatedCollections.map(collection => (
						<div
							key={collection.id}
							className='group bg-white rounded-2xl shadow-sm hover:shadow-md transition flex flex-col cursor-pointer p-4 items-center text-center overflow-visible'
						>
							{/* Trash icon */}
							<div className='w-full flex justify-end mb-2'>
								<button
									onClick={e => {
										e.stopPropagation()
										handleDeleteClick(collection.id)
									}}
									className='p-2 bg-red-100 rounded-full hover:bg-red-200 transition cursor-pointer'
									title='Delete collection'
								>
									<Trash2 className='w-5 h-5 text-red-600' />
								</button>
							</div>

							{/* Icon đại diện */}
							<div className='flex items-center justify-center h-16 w-16 mb-4 rounded-full bg-indigo-100'>
								<BookOpen className='w-8 h-8 text-indigo-600' />
							</div>

							{/* Content */}
							<h3 className='font-semibold text-gray-800 text-lg line-clamp-2'>
								{collection.title}
							</h3>
							<p className='text-sm text-gray-500 mt-1'>
								{collection.books.length}{' '}
								{collection.books.length === 1 ? 'book' : 'books'}
							</p>

							<div className='md:mt-3 mt-2'>
								<button
									className='flex items-center gap-1 text-indigo-600 font-medium text-sm hover:underline cursor-pointer'
									onClick={() => {
										router.push(
											`/home/dashboard/wishlist/collections/${collection.id}`,
										)
									}}
								>
									View Collection <ChevronRight className='w-4 h-4' />
								</button>
							</div>
						</div>
					))
				)}
			</div>

			{/* Pagination */}
			{totalPages > 1 && (
				<div className='flex justify-center items-center gap-2 mt-6 flex-wrap'>
					<button
						onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
						disabled={currentPage === 1}
						className='px-3 py-1 rounded-md border bg-white hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed transition'
					>
						Previous
					</button>

					{Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
						<button
							key={page}
							onClick={() => setCurrentPage(page)}
							className={`px-3 py-1 rounded-md border transition ${
								page === currentPage
									? 'bg-indigo-600 text-white border-indigo-600'
									: 'bg-white text-gray-700 hover:bg-indigo-50'
							}`}
						>
							{page}
						</button>
					))}

					<button
						onClick={() =>
							setCurrentPage(prev => Math.min(prev + 1, totalPages))
						}
						disabled={currentPage === totalPages}
						className='px-3 py-1 rounded-md border bg-white hover:bg-indigo-50 disabled:opacity-50 disabled:cursor-not-allowed transition'
					>
						Next
					</button>
				</div>
			)}

			<Modal
				isOpen={modalOpen}
				onClose={() => setModalOpen(false)}
				title='Delete Collection'
			>
				<p>Are you sure you want to delete this collection?</p>
				<div className='mt-4 flex justify-end gap-2'>
					<Button
						onClick={() => setModalOpen(false)}
						className='px-4 py-2 rounded-lg border transition cursor-pointer'
					>
						Cancel
					</Button>
					<Button
						onClick={handleConfirmDelete}
						className='px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 
						transition cursor-pointer'
						disabled={isPending}
					>
						{isPending ? 'Please wait...' : 'Delete'}
					</Button>
				</div>
			</Modal>
		</section>
	)
}

export default CollectionsList
