'use client'

import Image from 'next/image'
import type { CheckoutSession } from '@/lib/@types/checkout.type'
import type { Cart } from '@/lib/@types/cart.type'

interface OrderSummaryProps {
	cart: Cart | CheckoutSession['cart'] | null
	discount?: number
	showItems?: boolean
}

export default function OrderSummary({ cart, discount = 0, showItems = true }: OrderSummaryProps) {
	if (!cart) {
		return (
			<div className="bg-white rounded-lg sm:rounded-xl shadow-sm p-4 sm:p-6 sticky top-4 sm:top-8">
				<div className="animate-pulse space-y-3">
					<div className="h-5 bg-slate-200 rounded w-1/2"></div>
					<div className="h-16 bg-slate-200 rounded"></div>
					<div className="h-16 bg-slate-200 rounded"></div>
				</div>
			</div>
		)
	}

	const cartItems = cart.cartItems || []
	// Vision 2.0: cart.summary.{subtotal, discount, total}
	const subtotal = cart.summary?.subtotal || 0
	const cartDiscount = cart.summary?.discount || 0
	const finalDiscount = discount || cartDiscount
	const shippingFee: number = 0 // Free shipping
	const total = subtotal - finalDiscount + shippingFee

	const getTotalItems = () => {
		return cartItems.reduce((sum, item) => sum + item.quantity, 0)
	}

	return (
		<div className="bg-white rounded-lg sm:rounded-xl shadow-sm p-4 sm:p-6 sticky top-4 sm:top-8">
			<h3 className="text-lg font-semibold text-slate-800 mb-4">Order Summary</h3>

			{showItems && cartItems.length > 0 && (
				<div className="space-y-3 mb-4">
					{cartItems.map((item) => (
						<div key={item.id} className="flex gap-3">
							<div className="flex-shrink-0 w-12 h-16 bg-slate-200 rounded flex items-center justify-center overflow-hidden">
								{/* Vision 2.0: item.listing.book.coverImage */}
								{item.listing?.book?.coverImage ? (
									<Image
										src={item.listing.book.coverImage}
										alt={item.listing.book.title}
										width={48}
										height={64}
										className="w-full h-full object-cover"
									/>
								) : (
									<span className="text-sm text-slate-400">📖</span>
								)}
							</div>
							<div className="flex-1 min-w-0">
								{/* Vision 2.0: item.listing.book.title */}
								<h4 className="font-medium text-slate-800 text-sm line-clamp-2">
									{item.listing?.book?.title || 'Book'}
								</h4>
								<p className="text-slate-600 text-xs">Qty: {item.quantity}</p>
							</div>
							<div className="text-sm font-semibold text-slate-800">
								{/* Vision 2.0: item.listing.price or item.listing.finalPrice */}
								$
								{((item.listing?.finalPrice || item.listing?.price || 0) * item.quantity).toLocaleString(
									undefined,
									{ minimumFractionDigits: 2, maximumFractionDigits: 2 }
								)}
							</div>
						</div>
					))}
				</div>
			)}

			<div className="space-y-2 border-t border-slate-200 pt-4 mb-4">
				<div className="flex justify-between text-slate-600 text-sm">
					<span>Subtotal ({getTotalItems()} items)</span>
					<span>
						${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
					</span>
				</div>
				{finalDiscount > 0 && (
					<div className="flex justify-between text-green-600 text-sm">
						<span>Discount</span>
						<span>
							-$
							{finalDiscount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
						</span>
					</div>
				)}
				<div className="flex justify-between text-slate-600 text-sm">
					<span>Shipping</span>
					<span>
						{shippingFee === 0
							? 'Free'
							: `$${shippingFee.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
					</span>
				</div>
			</div>

			<div className="border-t border-slate-200 pt-4">
				<div className="flex justify-between items-center text-lg font-semibold text-slate-800">
					<span>Total</span>
					<span>
						${total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
					</span>
				</div>
			</div>
		</div>
	)
}
