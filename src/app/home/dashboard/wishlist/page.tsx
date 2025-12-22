'use client'

import HeroSections from '@/app/home/dashboard/wishlist/components/HeroSections'
import WishlistSummary from '@/app/home/dashboard/wishlist/components/WishlistSummary'
import WishlistGrid from '@/app/home/dashboard/wishlist/components/WishlistGrid'
import WishlistEmptyState from '@/app/home/dashboard/wishlist/components/WishlistEmptyState'
import { wishList } from '@/app/home/dashboard/wishlist/data/wishlist'

const WishlistPage = () => {
	const books = wishList

	const totalPrice = books.reduce((sum, book) => sum + (book.price || 0), 0)

	return (
		<main className='space-y-10 md:py-6 py-4'>
			<HeroSections />

			<WishlistSummary
				totalItems={books.length}
				totalPrice={totalPrice}
				onAddAllToCart={() => console.log('Add all to cart')}
				onClearWishlist={() => console.log('Clear wishlist')}
			/>

			{books.length === 0 ? (
				<WishlistEmptyState />
			) : (
				<WishlistGrid
					books={books}
					onRemove={id => console.log('Remove book:', id)}
				/>
			)}
		</main>
	)
}

export default WishlistPage
