'use client'

import {
	ShoppingCartIcon,
	TrashIcon,
	PlusIcon,
	MinusIcon,
	ArrowLeftIcon,
	Loader2Icon,
	XIcon,
	TagIcon,
	LogInIcon,
	UserPlusIcon,
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import Image from 'next/image'
import { useCart, useUpdateCartItem, useRemoveCartItem, useApplyVoucher, useRemoveVoucher } from '@/hooks/use-cart'
import type { CartItem } from '@/lib/@types'
import { formatCurrency } from '@/lib/utils'
import { useAuthStore } from '@/store'
import routes from '@/configs/routes'

const CartPage = () => {
	const { isLoggedIn, hasHydrated } = useAuthStore()
	const { data: cart, isLoading, error } = useCart()
	const updateCartItem = useUpdateCartItem()
	const removeCartItemMutation = useRemoveCartItem()
	const applyVoucher = useApplyVoucher()
	const removeVoucher = useRemoveVoucher()

	const [pendingUpdates, setPendingUpdates] = useState<Record<number, number>>({})
	const [promoCode, setPromoCode] = useState('')
	const [itemToRemove, setItemToRemove] = useState<CartItem | null>(null)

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

	// Wait for auth state to hydrate
	if (!hasHydrated) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-slate-50">
				<Loader2Icon className="h-12 w-12 animate-spin text-indigo-600" />
			</div>
		)
	}

	// Guest state - show friendly sign-in prompt
	if (!isLoggedIn) {
		return (
			<div className="min-h-screen bg-slate-50 py-4 md:py-8">
				<div className="container mx-auto px-3 sm:px-4 max-w-6xl">
					<div className="md:hidden mb-4">
						<Link
							href="/home/dashboard"
							className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
						>
							<ArrowLeftIcon className="w-4 h-4" />
							<span className="text-sm font-medium">Back to Shop</span>
						</Link>
					</div>

					<div className="mb-6 md:mb-8">
						<h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">Your Shopping Cart</h1>
					</div>

					<div className="bg-white rounded-lg sm:rounded-xl shadow-sm p-6 sm:p-8 md:p-12 text-center">
						<div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto mb-4 sm:mb-6 bg-indigo-100 rounded-full flex items-center justify-center">
							<ShoppingCartIcon className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-indigo-600" />
						</div>
						<h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-3 sm:mb-4">Sign in to view your cart</h2>
						<p className="text-slate-600 mb-6 sm:mb-8 max-w-md mx-auto text-sm sm:text-base">
							Create an account or sign in to save items to your cart and complete your purchase.
						</p>
						<div className="flex flex-col sm:flex-row gap-3 justify-center">
							<Link
								href={routes.signIn}
								className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm sm:text-base"
							>
								<LogInIcon className="w-4 h-4" />
								Sign In
							</Link>
							<Link
								href={routes.signUp}
								className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-colors duration-200 text-sm sm:text-base"
							>
								<UserPlusIcon className="w-4 h-4" />
								Create Account
							</Link>
						</div>
						<div className="mt-6 pt-6 border-t border-slate-200">
							<Link
								href="/home/dashboard"
								className="text-indigo-600 hover:text-indigo-700 font-medium text-sm sm:text-base"
							>
								Continue browsing
							</Link>
						</div>
					</div>
				</div>
			</div>
		)
	}

	if (isLoading) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-slate-50">
				<Loader2Icon className="h-12 w-12 animate-spin text-indigo-600" />
			</div>
		)
	}

	if (error) {
		return (
			<div className="min-h-screen flex items-center justify-center bg-slate-50">
				<div className="text-center">
					<p className="text-red-600 mb-4">Failed to load cart</p>
					<Link href="/home/dashboard" className="text-indigo-600 hover:underline">
						Return to Shop
					</Link>
				</div>
			</div>
		)
	}

	return (
		<div className="min-h-screen bg-slate-50 py-4 md:py-8">
			<div className="container mx-auto px-3 sm:px-4 max-w-6xl">
				<div className="md:hidden mb-4">
					<Link
						href="/home/dashboard"
						className="inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors"
					>
						<ArrowLeftIcon className="w-4 h-4" />
						<span className="text-sm font-medium">Back to Shop</span>
					</Link>
				</div>

				<div className="mb-6 md:mb-8">
					<h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">Your Shopping Cart</h1>
					{cartItems.length > 0 && (
						<p className="text-slate-600 text-sm sm:text-base">
							{getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'} in your cart
						</p>
					)}
				</div>

				{cartItems.length === 0 ? (
					<div className="bg-white rounded-lg sm:rounded-xl shadow-sm p-6 sm:p-8 md:p-12 text-center">
						<div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto mb-4 sm:mb-6 bg-slate-100 rounded-full flex items-center justify-center">
							<ShoppingCartIcon className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-slate-400" />
						</div>
						<h2 className="text-xl sm:text-2xl font-bold text-slate-800 mb-3 sm:mb-4">Your cart is empty</h2>
						<p className="text-slate-600 mb-6 sm:mb-8 max-w-md mx-auto text-sm sm:text-base">
							Looks like you haven&apos;t added any books to your cart yet. Start exploring our collection
							to find your next great read!
						</p>
						<Link
							href="/home/dashboard"
							className="inline-flex items-center px-5 sm:px-6 py-2.5 sm:py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm sm:text-base"
						>
							Continue Shopping
						</Link>
					</div>
				) : (
					<div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
						<div className="lg:col-span-2">
							<div className="bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden">
								<div className="p-4 sm:p-6 border-b border-slate-200">
									<h3 className="text-lg sm:text-xl font-semibold text-slate-800">Cart Items</h3>
								</div>

								<div className="divide-y divide-slate-200">
									{cartItems.map((item) => {
										const coverImage = item.listing.book.coverImage
										const displayTitle = item.listing.book.title

										return (
											<div key={item.id} className="p-4 sm:p-6">
												<div className="flex gap-3 sm:gap-4">
													<div className="flex-shrink-0 w-16 h-20 sm:w-20 sm:h-28 bg-slate-200 rounded-lg flex items-center justify-center overflow-hidden">
														{coverImage ? (
															<Image
																src={coverImage}
																alt={displayTitle}
																width={80}
																height={112}
																className="w-full h-full object-cover"
															/>
														) : (
															<span className="text-xl sm:text-2xl text-slate-400">📖</span>
														)}
													</div>

													<div className="flex-1 min-w-0">
														<h4 className="text-base sm:text-lg font-semibold text-slate-800 line-clamp-2 sm:line-clamp-1">
															{displayTitle}
														</h4>
														<p className="text-slate-600 text-xs sm:text-sm mb-1 sm:mb-2">
															Sold by {item.listing.seller.name}
														</p>
														<p className="text-indigo-600 font-bold text-base sm:text-lg">
															{formatCurrency(item.listing.finalPrice)}
														</p>

														{/* Mobile quantity controls */}
														<div className="flex items-center justify-between mt-2 sm:hidden">
															<div className="flex items-center gap-2">
																<button
																	onClick={() =>
																		handleQuantityChange(
																			item.listing.id,
																			getDisplayQuantity(item) - 1
																		)
																	}
																	disabled={updateCartItem.isPending}
																	className="w-7 h-7 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-50 transition-colors disabled:opacity-50"
																>
																	<MinusIcon className="w-3 h-3" />
																</button>
																<span className="w-8 text-center font-medium text-sm">
																	{getDisplayQuantity(item)}
																</span>
																<button
																	onClick={() =>
																		handleQuantityChange(
																			item.listing.id,
																			getDisplayQuantity(item) + 1
																		)
																	}
																	disabled={updateCartItem.isPending}
																	className="w-7 h-7 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-50 transition-colors disabled:opacity-50"
																>
																	<PlusIcon className="w-3 h-3" />
																</button>
															</div>

															<button
																onClick={() => handleRemoveItem(item)}
																disabled={removeCartItemMutation.isPending}
																className="flex items-center gap-1 text-red-600 hover:text-red-700 text-xs font-medium transition-colors disabled:opacity-50"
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
																onClick={() =>
																	handleQuantityChange(
																		item.listing.id,
																		getDisplayQuantity(item) - 1
																	)
																}
																disabled={updateCartItem.isPending}
																className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-50 transition-colors disabled:opacity-50"
															>
																<MinusIcon className="w-4 h-4" />
															</button>
															<span className="w-12 text-center font-medium">
																{getDisplayQuantity(item)}
															</span>
															<button
																onClick={() =>
																	handleQuantityChange(
																		item.listing.id,
																		getDisplayQuantity(item) + 1
																	)
																}
																disabled={updateCartItem.isPending}
																className="w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-50 transition-colors disabled:opacity-50"
															>
																<PlusIcon className="w-4 h-4" />
															</button>
														</div>

														<button
															onClick={() => handleRemoveItem(item)}
															disabled={removeCartItemMutation.isPending}
															className="flex items-center gap-1 text-red-600 hover:text-red-700 text-sm font-medium transition-colors disabled:opacity-50"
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
								<h3 className="text-lg font-semibold text-slate-800 mb-4">Order Summary</h3>

								<div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
									<div className="flex justify-between text-slate-600 text-sm sm:text-base">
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
									<div className="flex justify-between text-slate-600 text-sm sm:text-base">
										<span>Shipping</span>
										<span className="text-green-600">Free</span>
									</div>
								</div>

								<div className="border-t border-slate-200 pt-3 sm:pt-4 mb-4 sm:mb-6">
									<div className="flex justify-between items-center text-base sm:text-lg font-semibold text-slate-800">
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
												onClick={handleRemoveVoucher}
												disabled={removeVoucher.isPending}
												className="p-1 text-green-600 hover:text-green-800 disabled:opacity-50"
												title="Remove promo code"
											>
												<XIcon className="w-4 h-4" />
											</button>
										</div>
									</div>
								) : (
									<div className="mb-4 sm:mb-6">
										<label className="block text-sm font-medium text-slate-700 mb-2">Promo Code</label>
										<div className="flex gap-2">
											<input
												type="text"
												placeholder="Enter code"
												value={promoCode}
												onChange={(e) => setPromoCode(e.target.value)}
												onKeyDown={(e) => e.key === 'Enter' && handleApplyPromo()}
												className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
											/>
											<button
												onClick={handleApplyPromo}
												disabled={!promoCode.trim() || applyVoucher.isPending}
												className="px-3 sm:px-4 py-2 bg-slate-100 text-slate-700 font-medium rounded-lg hover:bg-slate-200 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
											>
												{applyVoucher.isPending ? 'Applying...' : 'Apply'}
											</button>
										</div>
									</div>
								)}

								<Link
									href="/home/checkout/shipping"
									className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-200 text-center block text-sm sm:text-base"
								>
									Proceed to Checkout
								</Link>

								<Link
									href="/home/dashboard"
									className="w-full border border-slate-300 text-slate-700 py-3 px-6 rounded-lg font-semibold hover:bg-slate-50 transition-colors duration-200 text-center block mt-3 text-sm sm:text-base"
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
							<h3 className="text-lg font-semibold text-slate-800 mb-2">Remove from cart?</h3>
							<p className="text-slate-600 text-sm mb-6">
								Are you sure you want to remove &quot;{itemToRemove.listing.book.title}&quot; from your
								cart?
							</p>
							<div className="flex gap-3 justify-end">
								<button
									onClick={() => setItemToRemove(null)}
									className="px-4 py-2 text-slate-700 font-medium hover:bg-slate-100 rounded-lg transition-colors"
								>
									Cancel
								</button>
								<button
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
