'use client'

import CollectionsList from '@/app/home/dashboard/wishlist/components/CollectionsList'
import HeroSections from '@/app/home/dashboard/wishlist/components/HeroSections'
import CollectionsEmptyState from '@/app/home/dashboard/wishlist/components/WishlistEmptyState'
import WishlistSummary from '@/app/home/dashboard/wishlist/components/WishlistSummary'
import Loading from '@/components/ui/loading'
import { useWishlist } from '@/hooks/use-wishlist'
import { mockCollections } from '@/mocks/data/mockData'
import { useCollectionStore, useUserStore } from '@/store'
import { useEffect } from 'react'

const WishlistPage = () => {
	const { user } = useUserStore()
	const { data, isLoading } = useWishlist(user?.id ?? 0)
	const { clearCollections, addCollection, setCollections } =
		useCollectionStore()

	useEffect(() => {
		setCollections(data?.result.collections ?? mockCollections)
	}, [data, setCollections])

	if (isLoading) return <Loading />

	return (
		<main className='flex flex-col md:gap-8 gap-4 md:py-6 py-4 md:mb-10 mb-4'>
			<HeroSections />

			<WishlistSummary
				totalItems={data?.result.totalBooks || 0}
				totalCollections={data?.result.totalCollections || 0}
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
