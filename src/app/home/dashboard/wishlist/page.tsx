'use client'

import CollectionsList from '@/app/home/dashboard/wishlist/components/CollectionsList'
import HeroSections from '@/app/home/dashboard/wishlist/components/HeroSections'
import CollectionsEmptyState from '@/app/home/dashboard/wishlist/components/WishlistEmptyState'
import WishlistSummary from '@/app/home/dashboard/wishlist/components/WishlistSummary'
import { useWishlist } from '@/hooks/use-wishlist'
import { mockCollections } from '@/mocks/data/mockData'
import { useCollectionStore } from '@/store'

const WishlistPage = () => {
	const { books } = useWishlist(true)
	const { clearCollections, addCollection } = useCollectionStore()
	const totalPrice = 10

	return (
		<main className='flex flex-col md:gap-8 gap-4 md:py-6 py-4 md:mb-10 mb-4'>
			<HeroSections />

			<WishlistSummary
				totalItems={books.length}
				totalCollections={totalPrice}
				onAddNewCollection={(title, des) =>
					addCollection({
						title,
						description: des || undefined,
					})
				}
				onClearWishlist={clearCollections}
			/>

			{mockCollections.length === 0 ? (
				<CollectionsEmptyState />
			) : (
				<CollectionsList />
			)}
		</main>
	)
}

export default WishlistPage
