'use client'

import {
	TrashIcon,
	PlusIcon,
	MinusIcon,
	ArrowLeftIcon,
	Loader2Icon,
	XIcon,
	TagIcon,
} from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { useCart, useUpdateCartItem, useRemoveCartItem, useApplyVoucher, useRemoveVoucher, useAvailableVouchers } from '@/hooks/use-cart'
import type { CartItem } from '@/lib/@types'
import { formatCurrency } from '@/lib/utils'
import { useAuthStore } from '@/store'
import routes from '@/configs/routes'
import { EmptyCart } from '@/components/EmptyState'

const CartPage = () => {
	const router = useRouter()
	const { isLoggedIn, hasHydrated } = useAuthStore()
	const { data: cart, isLoading, error } = useCart()
	const updateCartItem = useUpdateCartItem()
	const removeCartItemMutation = useRemoveCartItem()
	const applyVoucher = useApplyVoucher()
	const removeVoucher = useRemoveVoucher()
	const { data: availableVouchers } = useAvailableVouchers()

	const [pendingUpdates, setPendingUpdates] = useState<Record<number, number>>({})
	const [promoCode, setPromoCode] = useState('')
	const [itemToRemove, setItemToRemove] = useState<CartItem | null>(null)

	// Auth guard - redirect guests to login
	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			sessionStorage.setItem('redirectAfterLogin', '/home/cart')
			router.replace(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	const cartItems = cart?.cartItems ?? []

	const getTotalItems = () => {
		return cartItems.reduce((total, item) => total + item.quantity, 0)
	}

	const handleQuantityChange = (listingId: number, newQuantity: number) => {
		if (newQuantity < 1) return

		setPendingUpdates((prev) => ({ ...prev, [listingId]: newQuantity }))

		updateCartItem.mutate(
			{ listingId, data: { quantity: newQuantity } },
			{
				onSettled: () => {
					setPendingUpdates((prev) => {
						const next = { ...prev }
						delete next[listingId]
						return next
					})
				},
			}
		)
	}

	const handleRemoveItem = (item: CartItem) => {
		setItemToRemove(item)
	}

	const confirmRemoveItem = () => {
		if (itemToRemove) {
			removeCartItemMutation.mutate(itemToRemove.listing.id)
			setItemToRemove(null)
		}
	}

	const handleApplyPromo = () => {
		if (promoCode.trim()) {
			applyVoucher.mutate(promoCode.trim(), {
				onSuccess: () => setPromoCode(''),
			})
		}
	}

	const handleRemoveVoucher = () => {
		removeVoucher.mutate()
	}

	const getDisplayQuantity = (item: CartItem) => {
		return pendingUpdates[item.listing.id] ?? item.quantity
	}

	// Wait for auth state to hydrate or during redirect
	if (!hasHydrated || !isLoggedIn) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-parchment">
				<Loader2Icon className="h-12 w-12 animate-spin text-burgundy" />
			</div>
		)
	}

	if (isLoading) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-parchment">
				<Loader2Icon className="h-12 w-12 animate-spin text-burgundy" />
			</div>
		)
	}

	if (error) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-parchment">
				<div className="text-center">
					<p className="text-error mb-4">Failed to load cart</p>
					<Link href="/home/dashboard" className="text-burgundy hover:underline">
						Return to Shop
					</Link>
				</div>
			</div>
		)
	}

	return (
		<div className="min-h-screen bg-parchment py-4 md:py-8">
			<div className="container mx-auto px-3 sm:px-4 max-w-6xl">
				<div className="md:hidden mb-4">
					<Link
						href="/home/dashboard"
						className="inline-flex items-center gap-2 text-walnut hover:text-charcoal transition-colors"
					>
						<ArrowLeftIcon className="w-4 h-4" />
						<span className="text-sm font-medium">Back to Shop</span>
					</Link>
				</div>

				<div className="mb-6 md:mb-8">
					<h1 className="text-2xl sm:text-3xl font-bold text-charcoal mb-2">Your Shopping Cart</h1>
					{cartItems.length > 0 && (
						<p className="text-walnut text-sm sm:text-base">
							{getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'} in your cart
						</p>
					)}
				</div>

				{cartItems.length === 0 ? (
					<div className="bg-white rounded-lg sm:rounded-xl shadow-sm">
						<EmptyCart />
					</div>
				) : (
					<div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
						<div className="lg:col-span-2">
							<div className="bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden">
								<div className="p-4 sm:p-6 border-b border-linen">
									<h3 className="text-lg sm:text-xl font-semibold text-charcoal">Cart Items</h3>
								</div>

								<div className="divide-y divide-linen">
									{cartItems.map((item) => {
										const coverImage = item.listing.book.coverImage
										const displayTitle = item.listing.book.title

										return (
											<div key={item.id} className="p-4 sm:p-6">
												<div className="flex gap-3 sm:gap-4">
													<div className="flex-shrink-0 w-16 h-20 sm:w-20 sm:h-28 bg-linen rounded-lg flex items-center justify-center overflow-hidden">
														{coverImage ? (
															<Image
																src={coverImage}
																alt={displayTitle}
																width={80}
																height={112}
																className="w-full h-full object-cover"
															/>
														) : (
															<span className="text-xl sm:text-2xl text-stone">📖</span>
														)}
													</div>

													<div className="flex-1 min-w-0">
														<h4 className="text-base sm:text-lg font-semibold text-charcoal line-clamp-2 sm:line-clamp-1">
															{displayTitle}
														</h4>
														<p className="text-walnut text-xs sm:text-sm mb-1 sm:mb-2">
															Sold by {item.listing.seller.name}
														</p>
														<p className="text-burgundy font-bold text-base sm:text-lg">
															{formatCurrency(item.listing.finalPrice)}
														</p>

														{/* Mobile quantity controls */}
														<div className="flex items-center justify-between mt-2 sm:hidden">
															<div className="flex items-center gap-2">
																<button
																	type='button'
																	onClick={() =>
																		handleQuantityChange(
																			item.listing.id,
																			getDisplayQuantity(item) - 1
																		)
																	}
																	disabled={updateCartItem.isPending || getDisplayQuantity(item) <= 1}
																	className="w-7 h-7 rounded-full border border-stone flex items-center justify-center hover:bg-parchment transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
																	aria-label='Decrease quantity'
																	title={getDisplayQuantity(item) <= 1 ? 'Minimum quantity is 1' : undefined}
																>
																	<MinusIcon className="w-3 h-3" />
																</button>
																<span className="w-8 text-center font-medium text-sm">
																	{getDisplayQuantity(item)}
																</span>
																<button
																	type='button'
																	onClick={() =>
																		handleQuantityChange(
																			item.listing.id,
																			getDisplayQuantity(item) + 1
																		)
																	}
																	disabled={updateCartItem.isPending || getDisplayQuantity(item) >= item.listing.quantity}
																	className="w-7 h-7 rounded-full border border-stone flex items-center justify-center hover:bg-parchment transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
																	aria-label='Increase quantity'
																	title={getDisplayQuantity(item) >= item.listing.quantity ? `Only ${item.listing.quantity} available` : undefined}
																>
																	<PlusIcon className="w-3 h-3" />
																</button>
															</div>

															<button
																type='button'
																onClick={() => handleRemoveItem(item)}
																disabled={removeCartItemMutation.isPending}
																className="flex items-center gap-1 text-error hover:text-error/80 text-xs font-medium transition-colors disabled:opacity-50"
															>
																<TrashIcon className="w-3 h-3" />
																Remove
															</button>
														</div>
													</div>

													{/* Desktop quantity controls */}
													<div className="hidden sm:flex flex-col items-end gap-3">
														<div className="flex items-center gap-2">
															<button
																type='button'
																onClick={() =>
																	handleQuantityChange(
																		item.listing.id,
																		getDisplayQuantity(item) - 1
																	)
																}
																disabled={updateCartItem.isPending || getDisplayQuantity(item) <= 1}
																className="w-8 h-8 rounded-full border border-stone flex items-center justify-center hover:bg-parchment transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
																aria-label='Decrease quantity'
																title={getDisplayQuantity(item) <= 1 ? 'Minimum quantity is 1' : undefined}
															>
																<MinusIcon className="w-4 h-4" />
															</button>
															<span className="w-12 text-center font-medium">
																{getDisplayQuantity(item)}
															</span>
															<button
																type='button'
																onClick={() =>
																	handleQuantityChange(
																		item.listing.id,
																		getDisplayQuantity(item) + 1
																	)
																}
																disabled={updateCartItem.isPending || getDisplayQuantity(item) >= item.listing.quantity}
																className="w-8 h-8 rounded-full border border-stone flex items-center justify-center hover:bg-parchment transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
																aria-label='Increase quantity'
																title={getDisplayQuantity(item) >= item.listing.quantity ? `Only ${item.listing.quantity} available` : undefined}
															>
																<PlusIcon className="w-4 h-4" />
															</button>
														</div>

														<button
															type='button'
															onClick={() => handleRemoveItem(item)}
															disabled={removeCartItemMutation.isPending}
															className="flex items-center gap-1 text-error hover:text-error/80 text-sm font-medium transition-colors disabled:opacity-50"
														>
															<TrashIcon className="w-4 h-4" />
															Remove
														</button>
													</div>
												</div>
											</div>
										)
									})}
								</div>
							</div>
						</div>

						{/* Order Summary Sidebar */}
						<div className="lg:col-span-1">
							<div className="bg-white rounded-lg sm:rounded-xl shadow-sm p-4 sm:p-6 sticky top-4 sm:top-8">
								<h3 className="text-lg font-semibold text-charcoal mb-4">Order Summary</h3>

								<div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
									<div className="flex justify-between text-walnut text-sm sm:text-base">
										<span>Subtotal ({getTotalItems()} items)</span>
										<span>
											{formatCurrency(cart?.summary.subtotal)}
										</span>
									</div>
									{(cart?.summary.discount ?? 0) > 0 && (
										<div className="flex justify-between text-green-600 text-sm sm:text-base">
											<span>Discount</span>
											<span>
												-{formatCurrency(cart?.summary.discount)}
											</span>
										</div>
									)}
									<div className="flex justify-between text-walnut text-sm sm:text-base">
										<span>Shipping</span>
										<span className="text-green-600">Free</span>
									</div>
								</div>

								<div className="border-t border-linen pt-3 sm:pt-4 mb-4 sm:mb-6">
									<div className="flex justify-between items-center text-base sm:text-lg font-semibold text-charcoal">
										<span>Total</span>
										<span>
											{formatCurrency(cart?.summary.total)}
										</span>
									</div>
								</div>

								{/* Promo Code Section */}
								{cart?.voucher ? (
									<div className="mb-4 sm:mb-6 p-3 bg-green-50 border border-green-200 rounded-lg">
										<div className="flex items-center justify-between">
											<div className="flex items-center gap-2">
												<TagIcon className="w-4 h-4 text-green-600" />
												<span className="text-sm font-medium text-green-800">{cart.voucher.code}</span>
												<span className="text-xs text-green-600">
													(
													{cart.voucher.discountType === 'PERCENTAGE'
														? `${cart.voucher.discountValue}% off`
														: `${formatCurrency(cart.voucher.discountValue)} off`}
													)
												</span>
											</div>
											<button
													type='button'
													onClick={handleRemoveVoucher}
													disabled={removeVoucher.isPending}
													className="p-1 text-green-600 hover:text-green-800 disabled:opacity-50"
													title="Remove promo code"
													aria-label='Remove promo code'
											>
												<XIcon className="w-4 h-4" />
											</button>
										</div>
									</div>
								) : (
									<div className="mb-4 sm:mb-6">
										<label className="block text-sm font-medium text-walnut mb-2">Promo Code</label>
										<div className="flex gap-2">
											<input
												type="text"
												placeholder="Enter code"
												value={promoCode}
												onChange={(e) => setPromoCode(e.target.value)}
												onKeyDown={(e) => e.key === 'Enter' && handleApplyPromo()}
												className="flex-1 px-3 py-2 border border-stone rounded-lg focus:ring-2 focus:ring-burgundy focus:border-burgundy text-sm"
											/>
											<button
												type='button'
												onClick={handleApplyPromo}
												disabled={!promoCode.trim() || applyVoucher.isPending}
												className="px-3 sm:px-4 py-2 bg-parchment text-walnut font-medium rounded-lg hover:bg-linen transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
											>
												{applyVoucher.isPending ? 'Applying...' : 'Apply'}
											</button>
										</div>

										{/* Available Vouchers */}
										{availableVouchers && availableVouchers.length > 0 && (
											<div className="mt-3">
												<p className="text-xs text-stone mb-2">Available vouchers:</p>
												<div className="flex flex-wrap gap-2">
													{availableVouchers.map((v) => (
														<button
															type='button'
															key={v.id}
															onClick={() => setPromoCode(v.code)}
															className="text-xs px-2 py-1 bg-cream border border-stone/30 rounded-md hover:border-burgundy hover:text-burgundy transition-colors flex items-center gap-1"
															title={v.description || `Min order: ${formatCurrency(v.minOrderValue)}`}
														>
															<TagIcon className="w-3 h-3" />
															<span className="font-medium">{v.code}</span>
															<span className="text-stone">
																{v.discountType === 'PERCENTAGE' ? `${v.discountValue}% off` : `${formatCurrency(v.discountValue)} off`}
															</span>
														</button>
													))}
												</div>
											</div>
										)}
									</div>
								)}

								<Link
									href="/home/checkout/shipping"
									className="w-full bg-burgundy text-white py-3 px-6 rounded-lg font-semibold hover:bg-burgundy/90 transition-colors duration-200 text-center block text-sm sm:text-base"
								>
									Proceed to Checkout
								</Link>

								<Link
									href="/home/dashboard"
									className="w-full border border-stone text-walnut py-3 px-6 rounded-lg font-semibold hover:bg-parchment transition-colors duration-200 text-center block mt-3 text-sm sm:text-base"
								>
									Continue Shopping
								</Link>
							</div>
						</div>
					</div>
				)}

				{/* Remove Confirmation Modal */}
				{itemToRemove && (
					<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
						<div className="bg-white rounded-xl shadow-xl max-w-md w-full p-6">
							<h3 className="text-lg font-semibold text-charcoal mb-2">Remove from cart?</h3>
							<p className="text-walnut text-sm mb-6">
								Are you sure you want to remove &quot;{itemToRemove.listing.book.title}&quot; from your
								cart?
							</p>
							<div className="flex gap-3 justify-end">
								<button
									type='button'
									onClick={() => setItemToRemove(null)}
									className="px-4 py-2 text-walnut font-medium hover:bg-parchment rounded-lg transition-colors"
								>
									Cancel
								</button>
								<button
									type='button'
									onClick={confirmRemoveItem}
									disabled={removeCartItemMutation.isPending}
									className="px-4 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
								>
									{removeCartItemMutation.isPending ? 'Removing...' : 'Remove'}
								</button>
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	)
}

export default CartPage
