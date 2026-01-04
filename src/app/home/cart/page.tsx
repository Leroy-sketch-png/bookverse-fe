'use client'

import {
	ShoppingCartIcon,
	TrashIcon,
	PlusIcon,
	MinusIcon,
	ArrowLeftIcon,
	Loader2Icon,
} from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import Image from 'next/image'
import { useCart, useUpdateCartItem, useRemoveCartItem } from '@/hooks/use-cart'
import type { CartItem } from '@/lib/@types'

const CartPage = () => {
	const { data: cart, isLoading, error } = useCart()
	const updateCartItem = useUpdateCartItem()
	const removeCartItem = useRemoveCartItem()
	
	// Track optimistic updates for immediate UI feedback
	const [pendingUpdates, setPendingUpdates] = useState<Record<number, number>>({})

	const cartItems = cart?.cartItems ?? []

	const getTotalItems = () => {
		return cartItems.reduce((total, item) => total + item.quantity, 0)
	}

	const getTotalPrice = () => {
		return cart?.totalPrice ?? 0
	}

	const handleQuantityChange = (listingId: number, newQuantity: number) => {
		if (newQuantity < 1) return
		
		// Optimistic update for immediate feedback
		setPendingUpdates(prev => ({ ...prev, [listingId]: newQuantity }))
		
		updateCartItem.mutate(
			{ listingId, data: { quantity: newQuantity } },
			{
				onSettled: () => {
					// Clear pending update after mutation completes
					setPendingUpdates(prev => {
						const next = { ...prev }
						delete next[listingId]
						return next
					})
				}
			}
		)
	}

	const handleRemoveItem = (listingId: number) => {
		removeCartItem.mutate(listingId)
	}

	const getDisplayQuantity = (item: CartItem) => {
		return pendingUpdates[item.listingId] ?? item.quantity
	}

	if (isLoading) {
		return (
			<div className='min-h-screen flex items-center justify-center bg-slate-50'>
				<Loader2Icon className='h-12 w-12 animate-spin text-indigo-600' />
			</div>
		)
	}

	if (error) {
		return (
			<div className='min-h-screen flex items-center justify-center bg-slate-50'>
				<div className='text-center'>
					<p className='text-red-600 mb-4'>Failed to load cart</p>
					<Link
						href='/home/dashboard'
						className='text-indigo-600 hover:underline'
					>
						Return to Shop
					</Link>
				</div>
			</div>
		)
	}

	return (
		<div className='min-h-screen bg-slate-50 py-4 md:py-8'>
			<div className='container mx-auto px-3 sm:px-4 max-w-6xl'>
				<div className='md:hidden mb-4'>
					<Link
						href='/home/dashboard'
						className='inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors'
					>
						<ArrowLeftIcon className='w-4 h-4' />
						<span className='text-sm font-medium'>Back to Shop</span>
					</Link>
				</div>

				<div className='mb-6 md:mb-8'>
					<h1 className='text-2xl sm:text-3xl font-bold text-slate-800 mb-2'>
						Your Shopping Cart
					</h1>
					{cartItems.length > 0 && (
						<p className='text-slate-600 text-sm sm:text-base'>
							{getTotalItems()} {getTotalItems() === 1 ? 'item' : 'items'} in
							your cart
						</p>
					)}
				</div>

				{cartItems.length === 0 ? (
					<div className='bg-white rounded-lg sm:rounded-xl shadow-sm p-6 sm:p-8 md:p-12 text-center'>
						<div className='w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto mb-4 sm:mb-6 bg-slate-100 rounded-full flex items-center justify-center'>
							<ShoppingCartIcon className='w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-slate-400' />
						</div>
						<h2 className='text-xl sm:text-2xl font-bold text-slate-800 mb-3 sm:mb-4'>
							Your cart is empty
						</h2>
						<p className='text-slate-600 mb-6 sm:mb-8 max-w-md mx-auto text-sm sm:text-base'>
							Looks like you haven&apos;t added any books to your cart yet.
							Start exploring our collection to find your next great read!
						</p>
						<Link
							href='/home/dashboard'
							className='inline-flex items-center px-5 sm:px-6 py-2.5 sm:py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors duration-200 text-sm sm:text-base'
						>
							Continue Shopping
						</Link>
					</div>
				) : (
					<div className='grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8'>
						<div className='lg:col-span-2'>
							<div className='bg-white rounded-lg sm:rounded-xl shadow-sm overflow-hidden'>
								<div className='p-4 sm:p-6 border-b border-slate-200'>
									<h3 className='text-lg sm:text-xl font-semibold text-slate-800'>
										Cart Items
									</h3>
								</div>

								<div className='divide-y divide-slate-200'>
									{cartItems.map(item => {
										const coverImage = item.listing.photos?.find(p => p.isPrimary)?.url ?? item.listing.photos?.[0]?.url
										const displayTitle = item.listing.titleOverride || item.listing.bookTitle
										
										return (
										<div key={item.id} className='p-4 sm:p-6'>
											<div className='flex gap-3 sm:gap-4'>
												<div className='flex-shrink-0 w-16 h-20 sm:w-20 sm:h-28 bg-slate-200 rounded-lg flex items-center justify-center overflow-hidden'>
													{coverImage ? (
														<Image
															src={coverImage}
															alt={displayTitle}
															width={80}
															height={112}
															className='w-full h-full object-cover'
														/>
													) : (
														<span className='text-xl sm:text-2xl text-slate-400'>
															📖
														</span>
													)}
												</div>

												<div className='flex-1 min-w-0'>
													<h4 className='text-base sm:text-lg font-semibold text-slate-800 line-clamp-2 sm:line-clamp-1'>
														{displayTitle}
													</h4>
													<p className='text-slate-600 text-xs sm:text-sm mb-1 sm:mb-2'>
														Sold by {item.listing.sellerName}
													</p>
													<p className='text-indigo-600 font-bold text-base sm:text-lg'>
														${item.listing.price?.toLocaleString()}
													</p>

													<div className='flex items-center justify-between mt-2 sm:hidden'>
														<div className='flex items-center gap-2'>
															<button
																onClick={() =>
																	handleQuantityChange(
																		item.listingId,
																		getDisplayQuantity(item) - 1,
																	)
																}
																disabled={updateCartItem.isPending}
																className='w-7 h-7 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-50 transition-colors disabled:opacity-50'
															>
																<MinusIcon className='w-3 h-3' />
															</button>
															<span className='w-8 text-center font-medium text-sm'>
																{getDisplayQuantity(item)}
															</span>
															<button
																onClick={() =>
																	handleQuantityChange(
																		item.listingId,
																		getDisplayQuantity(item) + 1,
																	)
																}
																disabled={updateCartItem.isPending}
																className='w-7 h-7 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-50 transition-colors disabled:opacity-50'
															>
																<PlusIcon className='w-3 h-3' />
															</button>
														</div>

														<button
															onClick={() => handleRemoveItem(item.listingId)}
															disabled={removeCartItem.isPending}
															className='flex items-center gap-1 text-red-600 hover:text-red-700 text-xs font-medium transition-colors disabled:opacity-50'
														>
															<TrashIcon className='w-3 h-3' />
															Remove
														</button>
													</div>
												</div>

												<div className='hidden sm:flex flex-col items-end gap-3'>
													<div className='flex items-center gap-2'>
														<button
															onClick={() =>
																handleQuantityChange(item.listingId, getDisplayQuantity(item) - 1)
															}
															disabled={updateCartItem.isPending}
															className='w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-50 transition-colors disabled:opacity-50'
														>
															<MinusIcon className='w-4 h-4' />
														</button>
														<span className='w-12 text-center font-medium'>
															{getDisplayQuantity(item)}
														</span>
														<button
															onClick={() =>
																handleQuantityChange(item.listingId, getDisplayQuantity(item) + 1)
															}
															disabled={updateCartItem.isPending}
															className='w-8 h-8 rounded-full border border-slate-300 flex items-center justify-center hover:bg-slate-50 transition-colors disabled:opacity-50'
														>
															<PlusIcon className='w-4 h-4' />
														</button>
													</div>

													<button
														onClick={() => handleRemoveItem(item.listingId)}
														disabled={removeCartItem.isPending}
														className='flex items-center gap-1 text-red-600 hover:text-red-700 text-sm font-medium transition-colors disabled:opacity-50'
													>
														<TrashIcon className='w-4 h-4' />
														Remove
													</button>
												</div>
											</div>
										</div>
									)})}
								</div>
							</div>
						</div>

						<div className='lg:col-span-1'>
							<div className='bg-white rounded-lg sm:rounded-xl shadow-sm p-4 sm:p-6 sticky top-4 sm:top-8'>
								<h3 className='text-lg font-semibold text-slate-800 mb-4'>
									Order Summary
								</h3>

								<div className='space-y-2 sm:space-y-3 mb-4 sm:mb-6'>
									<div className='flex justify-between text-slate-600 text-sm sm:text-base'>
										<span>Subtotal ({getTotalItems()} items)</span>
										<span>₫{getTotalPrice().toLocaleString()}</span>
									</div>
									<div className='flex justify-between text-slate-600 text-sm sm:text-base'>
										<span>Shipping</span>
										<span className='text-green-600'>Free</span>
									</div>
									<div className='flex justify-between text-slate-600 text-sm sm:text-base'>
										<span>Tax</span>
										<span>₫{(getTotalPrice() * 0.1).toLocaleString()}</span>
									</div>
								</div>

								<div className='border-t border-slate-200 pt-3 sm:pt-4 mb-4 sm:mb-6'>
									<div className='flex justify-between items-center text-base sm:text-lg font-semibold text-slate-800'>
										<span>Total</span>
										<span>₫{(getTotalPrice() * 1.1).toLocaleString()}</span>
									</div>
								</div>

								<div className='mb-4 sm:mb-6'>
									<label className='block text-sm font-medium text-slate-700 mb-2'>
										Promo Code
									</label>
									<div className='flex gap-2'>
										<input
											type='text'
											placeholder='Enter code'
											className='flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm'
										/>
										<button className='px-3 sm:px-4 py-2 bg-slate-100 text-slate-700 font-medium rounded-lg hover:bg-slate-200 transition-colors text-sm'>
											Apply
										</button>
									</div>
								</div>

								<Link
									href='/home/checkout/shipping'
									className='w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-200 text-center block text-sm sm:text-base'
								>
									Proceed to Checkout
								</Link>

								<Link
									href='/home/dashboard'
									className='w-full border border-slate-300 text-slate-700 py-3 px-6 rounded-lg font-semibold hover:bg-slate-50 transition-colors duration-200 text-center block mt-3 text-sm sm:text-base'
								>
									Continue Shopping
								</Link>
							</div>
						</div>
					</div>
				)}

				{cartItems.length > 0 && (
					<section className='mt-8 sm:mt-12'>
						<div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6'>
							<h3 className='text-xl sm:text-2xl font-bold text-slate-800'>
								Frequently Bought Together
							</h3>
							<Link
								href='/categories'
								className='text-indigo-600 hover:text-indigo-700 font-medium text-sm sm:text-base'
							>
								See all →
							</Link>
						</div>

						<div className='grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6'>
							<Link
								href='/product/1'
								className='bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200'
							>
								<div className='h-32 sm:h-40 md:h-48 bg-slate-200 flex items-center justify-center'>
									<span className='text-2xl sm:text-3xl md:text-4xl'>📖</span>
								</div>
								<div className='p-3 sm:p-4'>
									<h4 className='font-semibold text-slate-800 mb-1 text-sm sm:text-base'>
										Product A
									</h4>
									<p className='text-indigo-600 font-bold text-sm sm:text-base'>
										₫100,000
									</p>
								</div>
							</Link>

							<Link
								href='/product/2'
								className='bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200'
							>
								<div className='h-32 sm:h-40 md:h-48 bg-slate-200 flex items-center justify-center'>
									<span className='text-2xl sm:text-3xl md:text-4xl'>📖</span>
								</div>
								<div className='p-3 sm:p-4'>
									<h4 className='font-semibold text-slate-800 mb-1 text-sm sm:text-base'>
										Product B
									</h4>
									<p className='text-indigo-600 font-bold text-sm sm:text-base'>
										₫120,000
									</p>
								</div>
							</Link>

							<Link
								href='/product/3'
								className='bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200'
							>
								<div className='h-32 sm:h-40 md:h-48 bg-slate-200 flex items-center justify-center'>
									<span className='text-2xl sm:text-3xl md:text-4xl'>📖</span>
								</div>
								<div className='p-3 sm:p-4'>
									<h4 className='font-semibold text-slate-800 mb-1 text-sm sm:text-base'>
										Product C
									</h4>
									<p className='text-indigo-600 font-bold text-sm sm:text-base'>
										₫150,000
									</p>
								</div>
							</Link>
						</div>
					</section>
				)}
			</div>
		</div>
	)
}

export default CartPage
