'use client'

import { ShoppingCart, Trash2, Heart } from 'lucide-react'

interface WishlistSummaryProps {
	totalItems?: number
	totalPrice?: number
	onAddAllToCart?: () => void
	onClearWishlist?: () => void
}

const WishlistSummary = ({
	totalItems = 0,
	totalPrice = 0,
	onAddAllToCart,
	onClearWishlist,
}: WishlistSummaryProps) => {
	return (
		<section
			className='
        px-4 md:px-6
        flex flex-col md:flex-row
        items-start md:items-center
        justify-between gap-4
        rounded-2xl border bg-white
        p-5 shadow-sm
      '
		>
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
						{totalItems} {totalItems === 1 ? 'book' : 'books'} saved
						{totalItems > 0 && (
							<span className='ml-1'>• Estimated ${totalPrice.toFixed(2)}</span>
						)}
					</p>
				</div>
			</div>

			{/* RIGHT: Actions */}
			<div className='flex flex-wrap gap-3'>
				<button
					onClick={onAddAllToCart}
					disabled={totalItems === 0}
					className='
            inline-flex items-center gap-2
            rounded-xl bg-indigo-600 px-5 py-2.5
            text-sm font-semibold text-white
            hover:bg-indigo-700 transition
            disabled:opacity-50 disabled:cursor-not-allowed
          '
				>
					<ShoppingCart size={16} />
					Add all to cart
				</button>

				<button
					onClick={onClearWishlist}
					disabled={totalItems === 0}
					className='
            inline-flex items-center gap-2
            rounded-xl border px-5 py-2.5
            text-sm font-semibold text-slate-600
            hover:bg-slate-50 transition
            disabled:opacity-50 disabled:cursor-not-allowed
          '
				>
					<Trash2 size={16} />
					Clear wishlist
				</button>
			</div>
		</section>
	)
}

export default WishlistSummary
