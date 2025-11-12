'use client'

import Image from 'next/image'

interface CartItem {
	id: string
	title: string
	author: string
	price: number
	quantity: number
	coverImage: string | null
}

interface OrderSummaryProps {
	cartItems: CartItem[]
}

export default function OrderSummary({ cartItems }: OrderSummaryProps) {
	const getTotalItems = () => {
		return cartItems.reduce((total, item) => total + item.quantity, 0)
	}

	const getSubtotal = () => {
		return cartItems.reduce(
			(total, item) => total + item.price * item.quantity,
			0,
		)
	}

	const shippingFee = 25000
	const taxFee = 15000
	const totalPrice = getSubtotal() + shippingFee + taxFee

	return (
		<div className='bg-white rounded-lg sm:rounded-xl shadow-sm p-4 sm:p-6 sticky top-4 sm:top-8'>
			<h3 className='text-lg font-semibold text-slate-800 mb-4'>
				Order Summary
			</h3>

			<div className='space-y-3 mb-4'>
				{cartItems.map(item => (
					<div key={item.id} className='flex gap-3'>
						<div className='flex-shrink-0 w-12 h-16 bg-slate-200 rounded flex items-center justify-center'>
							{item.coverImage ? (
								<Image
									src={item.coverImage}
									alt={item.title}
									width={48}
									height={64}
									className='w-full h-full object-cover rounded'
								/>
							) : (
								<span className='text-sm text-slate-400'>📖</span>
							)}
						</div>
						<div className='flex-1 min-w-0'>
							<h4 className='font-medium text-slate-800 text-sm line-clamp-2'>
								{item.title}
							</h4>
							<p className='text-slate-600 text-xs'>Qty: {item.quantity}</p>
						</div>
						<div className='text-sm font-semibold text-slate-800'>
							₫{(item.price * item.quantity).toLocaleString()}
						</div>
					</div>
				))}
			</div>

			<div className='space-y-2 border-t border-slate-200 pt-4 mb-4'>
				<div className='flex justify-between text-slate-600 text-sm'>
					<span>Subtotal ({getTotalItems()} items)</span>
					<span>₫{getSubtotal().toLocaleString()}</span>
				</div>
				<div className='flex justify-between text-slate-600 text-sm'>
					<span>Shipping</span>
					<span>₫{shippingFee.toLocaleString()}</span>
				</div>
				<div className='flex justify-between text-slate-600 text-sm'>
					<span>Tax</span>
					<span>₫{taxFee.toLocaleString()}</span>
				</div>
			</div>

			<div className='border-t border-slate-200 pt-4'>
				<div className='flex justify-between items-center text-lg font-semibold text-slate-800'>
					<span>Total</span>
					<span>₫{totalPrice.toLocaleString()}</span>
				</div>
			</div>
		</div>
	)
}
