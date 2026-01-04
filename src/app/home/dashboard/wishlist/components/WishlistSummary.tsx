'use client'

import Modal from '@/components/Modal'
import { Button } from '@/components/ui/button'
import { useClearAllCollections } from '@/hooks/use-clear-all-collections'
import { useCreateCollection } from '@/hooks/use-create-collection'
import { Heart, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'react-toastify'

interface WishlistSummaryProps {
	totalItems?: number
	totalCollections?: number
	onAddNewCollection: (title: string, description?: string) => void
	onClearWishlist: () => void
}

const WishlistSummary = ({
	totalItems = 0,
	totalCollections = 0,
	onAddNewCollection,
	onClearWishlist,
}: WishlistSummaryProps) => {
	const [modalOpen, setModalOpen] = useState(false)
	const [newCollectionTitle, setNewCollectionTitle] = useState('')
	const [newCollectionDescription, setNewCollectionDescription] = useState('')
	const [modalClearCollectionsOpen, setModalClearCollectionsOpen] =
		useState<boolean>(false)
	const { mutate, isPending } = useCreateCollection()
	const { mutate: mutateClearAll, isPending: isClearAllPending } =
		useClearAllCollections()

	const handleConfirm = () => {
		if (isClearAllPending) return

		mutateClearAll(undefined, {
			onSuccess: data => {
				if (data && data.result) {
					onClearWishlist()
					setModalClearCollectionsOpen(false)
				}
			},
		})
	}

	const handleAddCollection = () => {
		if (newCollectionTitle.trim() === '') {
			toast.error('Collection title cannot be empty!', {
				position: 'bottom-right',
			})
			return
		}

		if (isPending) return

		mutate(
			{
				title: newCollectionTitle,
				description: newCollectionDescription?.trim() ?? undefined,
			},
			{
				onSuccess: data => {
					if (data && data.result) {
						onAddNewCollection(
							data.result.title,
							data.result.description?.trim() ?? undefined,
						)
						setNewCollectionTitle('')
						setNewCollectionDescription('')
						setModalOpen(false)
					}
				},
			},
		)
	}

	return (
		<>
			{/* Wishlist Summary */}
			<section className='px-4 md:px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 rounded-2xl border bg-white p-5 shadow-sm'>
				{/* LEFT: Info */}
				<div className='flex items-center gap-4'>
					<div className='flex h-12 w-12 items-center justify-center rounded-xl bg-pink-100'>
						<Heart className='h-6 w-6 text-pink-600' />
					</div>
					<div>
						<h3 className='text-lg font-semibold text-slate-800'>
							Your Wishlist
						</h3>
						<p className='text-sm text-slate-500'>
							{totalItems} {totalItems === 1 ? 'book' : 'books'} saved •{' '}
							{totalCollections}{' '}
							{totalCollections === 1 ? 'collection' : 'collections'}
						</p>
					</div>
				</div>

				{/* Buttons */}
				<div className='flex flex-wrap gap-3'>
					<button
						onClick={() => setModalOpen(true)}
						className='inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 transition cursor-pointer'
					>
						<Plus size={16} />
						Add new collection
					</button>

					<button
						onClick={() => setModalClearCollectionsOpen(true)}
						disabled={totalItems === 0}
						className='inline-flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer'
					>
						<Trash2 size={16} />
						Clear all collections
					</button>
				</div>
			</section>

			<Modal
				isOpen={modalClearCollectionsOpen}
				onClose={() => setModalClearCollectionsOpen(false)}
				title='Clear All Collections'
			>
				<p>Are you sure you want to clear all your collections?</p>
				<div className='mt-4 flex justify-end gap-2'>
					<Button
						onClick={() => setModalClearCollectionsOpen(false)}
						className='px-4 py-2 rounded-lg border transition cursor-pointer'
					>
						Cancel
					</Button>
					<Button
						onClick={handleConfirm}
						className='px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 
						transition cursor-pointer'
						disabled={isClearAllPending}
					>
						{isClearAllPending ? 'Please wait...' : 'Confirm'}
					</Button>
				</div>
			</Modal>

			<Modal
				isOpen={modalOpen}
				onClose={() => setModalOpen(false)}
				title='Add New Collection'
			>
				<div className='flex flex-col gap-2'>
					{/* Title Input */}
					<label className='text-sm font-medium text-slate-700' htmlFor='title'>
						Collection Title
					</label>
					<input
						id='title'
						type='text'
						placeholder='Enter collection title'
						value={newCollectionTitle}
						onChange={e => setNewCollectionTitle(e.target.value)}
						className='w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500'
					/>

					{/* Description Input */}
					<label className='text-sm font-medium text-slate-700' htmlFor='des'>
						Collection Description (Optional)
					</label>
					<textarea
						id='des'
						placeholder='Enter description'
						value={newCollectionDescription}
						onChange={e => setNewCollectionDescription(e.target.value)}
						className='w-full rounded-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none'
						rows={3}
					/>

					{/* Submit Button */}
					<Button
						onClick={handleAddCollection}
						className='w-full rounded-xl bg-indigo-600 px-4 py-2 text-white 
						font-semibold hover:bg-indigo-700 transition cursor-pointer md:mt-3 mt-2'
						disabled={isPending}
					>
						{isPending ? 'Please wait...' : 'Add Collection'}
					</Button>
				</div>
			</Modal>
		</>
	)
}

export default WishlistSummary
