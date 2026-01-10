'use client'

import Image from 'next/image'
import type { CheckoutSession, ShippingAddressData } from '@/lib/@types/checkout.type'
import type { Cart } from '@/lib/@types/cart.type'
import { formatCurrency } from '@/lib/utils'
import { useShippingFee } from '@/hooks/use-shipping'
import { Loader2 } from 'lucide-react'

interface OrderSummaryProps {
	cart: Cart | CheckoutSession['cart'] | null
	discount?: number
	showItems?: boolean
	/** Selected shipping address for calculating shipping fee */
	shippingAddress?: ShippingAddressData | null
	/** Override shipping fee (if already calculated) */
	shippingFeeOverride?: number
}

export default function OrderSummary({ 
	cart, 
	discount = 0, 
	showItems = true,
	shippingAddress,
	shippingFeeOverride,
}: OrderSummaryProps) {
	// Calculate shipping fee from GHN if we have address with districtId and wardCode
	const { data: shippingRate, isLoading: shippingLoading } = useShippingFee({
		toDistrictId: shippingAddress?.districtId ?? null,
		toWardCode: shippingAddress?.wardCode ?? null,
		quantity: cart?.cartItems?.reduce((sum, item) => sum + item.quantity, 0) ?? 1,
	})
	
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
	
	// Use override if provided, otherwise use calculated rate, fallback to 0
	const shippingFee = shippingFeeOverride ?? (shippingRate?.fee ?? 0)
	const hasShippingAddress = shippingAddress && shippingAddress.districtId && shippingAddress.wardCode
	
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
								{formatCurrency((item.listing?.finalPrice || item.listing?.price || 0) * item.quantity)}
							</div>
						</div>
					))}
				</div>
			)}

			<div className="space-y-2 border-t border-slate-200 pt-4 mb-4">
				<div className="flex justify-between text-slate-600 text-sm">
					<span>Subtotal ({getTotalItems()} items)</span>
					<span>
						{formatCurrency(subtotal)}
					</span>
				</div>
				{finalDiscount > 0 && (
					<div className="flex justify-between text-green-600 text-sm">
						<span>Discount</span>
						<span>
							-{formatCurrency(finalDiscount)}
						</span>
					</div>
				)}
				<div className="flex justify-between text-slate-600 text-sm">
					<span>Shipping</span>
					<span>
						{shippingLoading ? (
							<Loader2 className="h-4 w-4 animate-spin" />
						) : !hasShippingAddress ? (
							<span className="text-slate-400">Select address</span>
						) : shippingFee === 0 ? (
							'Free'
						) : (
							formatCurrency(shippingFee)
						)}
					</span>
				</div>
			</div>

			<div className="border-t border-slate-200 pt-4">
				<div className="flex justify-between items-center text-lg font-semibold text-slate-800">
					<span>Total</span>
					<span>
						{formatCurrency(total)}
					</span>
				</div>
			</div>
		</div>
	)
}
