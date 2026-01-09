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
import { formatCurrency } from '@/lib/utils'
import { Heart, ShoppingCart, Trash2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { useAddToCart } from '@/hooks/use-cart'
import { toast } from 'react-toastify'
import { useState } from 'react'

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
		addToCart(
			{ listingId, quantity: 1 },
			{
				onSuccess: () => {
					toast.success('Added to cart!')
				},
			}
		)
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
							<div className="w-24 h-32 bg-gray-200 rounded" />
							<div className="flex-1 space-y-3">
								<div className="h-5 bg-gray-200 rounded w-1/2" />
								<div className="h-4 bg-gray-200 rounded w-1/4" />
								<div className="h-4 bg-gray-200 rounded w-1/3" />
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
						({items.length} {items.length === 1 ? 'item' : 'items'})
					</span>
				)}
			</h2>

			{items.length === 0 ? (
				<div className="text-center py-16">
					<Heart className="w-16 h-16 mx-auto text-gray-300 mb-4" />
					<h3 className="text-lg font-semibold mb-2">Your wishlist is empty</h3>
					<p className="text-muted-foreground mb-6">Start adding books you love to save them for later</p>
					<Link href={routes.home}>
						<Button>Browse Books</Button>
					</Link>
				</div>
			) : (
				<div className="space-y-4">
					{items.map((item) => (
						<div key={item.id} className="flex gap-4 p-4 border rounded-lg hover:shadow-sm transition">
							{/* Book Cover - Vision 2.0: item.listing.id, item.listing.book.coverImage */}
							<Link href={routes.books.detail(String(item.listing.id))}>
								<div className="relative w-24 h-32 flex-shrink-0">
									<Image
										src={item.listing.book.coverImage || '/images/book-placeholder.svg'}
										alt={item.listing.book.title}
										fill
										className="object-cover rounded"
									/>
								</div>
							</Link>

							{/* Book Details - Vision 2.0: nested listing.book.* */}
							<div className="flex-1 min-w-0">
								<Link href={routes.books.detail(String(item.listing.id))}>
									<h3 className="font-semibold text-lg hover:text-primary transition line-clamp-2">
										{item.listing.book.title}
									</h3>
								</Link>

								<div className="flex items-center gap-2 mt-2">
									<span className="text-sm px-2 py-0.5 bg-gray-100 rounded text-gray-700">
										{item.listing.condition}
									</span>
									{item.listing.quantity > 0 ? (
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
									disabled={isAddingToCart || item.listing.quantity === 0}
								>
									<ShoppingCart className="w-4 h-4 mr-1" />
									Add to Cart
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
							Are you sure you want to remove &quot;{itemToRemove?.listing.book.title}&quot; from your
							wishlist?
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Cancel</AlertDialogCancel>
						<AlertDialogAction onClick={confirmRemove} className="bg-red-600 hover:bg-red-700">
							Remove
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	)
}
