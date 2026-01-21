'use client'

import { Button } from '@/components/ui/button'
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import routes from '@/configs/routes'
import { useWishlistItems, useRemoveFromWishlist } from '@/hooks/use-wishlist'
import { WishlistItem } from '@/lib/@types/wishlist.type'
import { DEFAULT_BOOK_COVER } from '@/lib/image-fallbacks'
import { formatCurrency } from '@/lib/utils'
import { Heart, ShoppingCart, Trash2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useAddToCart } from '@/hooks/use-cart'
import { toast } from 'react-toastify'
import { useState } from 'react'
import { EmptyWishlist } from '@/components/EmptyState'

export default function WishlistTab() {
	const { data: wishlistData, isLoading, error } = useWishlistItems()
	const { mutate: removeFromWishlist, isPending: isRemoving } = useRemoveFromWishlist()
	const { mutate: addToCart, isPending: isAddingToCart } = useAddToCart()
	const [itemToRemove, setItemToRemove] = useState<WishlistItem | null>(null)

	// Vision 2.0: service already unwraps result, so items are directly on data
	const items: WishlistItem[] = wishlistData?.items || []

	const handleRemove = (item: WishlistItem) => {
		setItemToRemove(item)
	}

	const confirmRemove = () => {
		if (itemToRemove) {
			// Vision 2.0: use listing.id instead of listingId
			removeFromWishlist(itemToRemove.listing.id)
			setItemToRemove(null)
		}
	}

	const handleAddToCart = (listingId: number) => {
		addToCart({ listingId, quantity: 1 })
	}

	if (isLoading) {
		return (
			<div className="p-6">
				<h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
					<Heart className="w-6 h-6 text-red-500" />
					My Wishlist
				</h2>
				<div className="space-y-4">
					{[1, 2, 3].map((i) => (
						<div key={i} className="animate-pulse flex gap-4 p-4 border rounded-lg">
							<div className="w-24 h-32 bg-linen rounded" />
							<div className="flex-1 space-y-3">
								<div className="h-5 bg-linen rounded w-1/2" />
								<div className="h-4 bg-linen rounded w-1/4" />
								<div className="h-4 bg-linen rounded w-1/3" />
							</div>
						</div>
					))}
				</div>
			</div>
		)
	}

	if (error) {
		return (
			<div className="p-6">
				<h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
					<Heart className="w-6 h-6 text-red-500" />
					My Wishlist
				</h2>
				<div className="text-center py-12 text-red-600">Failed to load wishlist. Please try again.</div>
			</div>
		)
	}

	return (
		<div className="p-6">
			<h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
				<Heart className="w-6 h-6 text-red-500 fill-red-500" />
				My Wishlist
				{items.length > 0 && (
					<span className="text-sm font-normal text-muted-foreground">
						({items.length} {items.length === 1 ? 'listing' : 'listings'})
					</span>
				)}
			</h2>

			{items.length === 0 ? (
				<EmptyWishlist />
			) : (
				<div className="space-y-4">
					{items.map((item) => (
						<div key={item.id} className="flex gap-4 p-4 border rounded-lg hover:shadow-sm transition">
							{/* Book Cover - Backend: ListingSummaryResponse (flat) */}
							<Link href={routes.listings.detail(item.listing.id)}>
								<div className="relative w-24 h-32 flex-shrink-0">
									<Image
										src={item.listing.mainPhotoUrl || DEFAULT_BOOK_COVER}
											onError={(e) => { e.currentTarget.src = DEFAULT_BOOK_COVER }}
										alt={item.listing.displayTitle}
										fill									sizes='96px'										className="object-cover rounded"
									/>
								</div>
							</Link>

							{/* Book Details - Backend: ListingSummaryResponse (flat) */}
							<div className="flex-1 min-w-0">
								<Link href={routes.listings.detail(item.listing.id)}>
									<h3 className="font-semibold text-lg hover:text-primary transition line-clamp-2">
										{item.listing.displayTitle}
									</h3>
								</Link>

								<div className="flex items-center gap-2 mt-2">
									<span className="text-sm px-2 py-0.5 bg-parchment rounded text-walnut">
										{item.listing.condition.replace('_', ' ')}
									</span>
									{item.inStock ? (
										<span className="text-sm text-green-600">In Stock</span>
									) : (
										<span className="text-sm text-red-600">Out of Stock</span>
									)}
								</div>

								<div className="flex items-center gap-2 mt-3">
									<span className="text-xl font-bold text-primary">
										{formatCurrency(item.listing.price)}
									</span>
								</div>

								<p className="text-xs text-muted-foreground mt-2">
									Added {new Date(item.addedAt).toLocaleDateString('vi-VN')}
								</p>
							</div>

							{/* Actions */}
							<div className="flex flex-col gap-2 justify-center">
								<Button
									size="sm"
									onClick={() => handleAddToCart(item.listing.id)}
									disabled={isAddingToCart || !item.inStock}
								>
									<ShoppingCart className="w-4 h-4 mr-1" />
									{isAddingToCart ? 'Adding...' : 'Add to Cart'}
								</Button>
								<Button
									variant="outline"
									size="sm"
									onClick={() => handleRemove(item)}
									disabled={isRemoving}
									className="text-red-600 hover:text-red-700 hover:bg-red-50"
								>
									<Trash2 className="w-4 h-4 mr-1" />
									Remove
								</Button>
							</div>
						</div>
					))}
				</div>
			)}

			{/* Remove Confirmation Dialog */}
			<AlertDialog open={!!itemToRemove} onOpenChange={() => setItemToRemove(null)}>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>Remove from Wishlist?</AlertDialogTitle>
						<AlertDialogDescription>
							Are you sure you want to remove &quot;{itemToRemove?.listing.displayTitle}&quot; from your
							wishlist?
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel disabled={isRemoving}>Cancel</AlertDialogCancel>
						<AlertDialogAction 
							onClick={confirmRemove} 
							className="bg-red-600 hover:bg-red-700"
							disabled={isRemoving}
						>
							{isRemoving ? 'Removing...' : 'Remove'}
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	)
}
