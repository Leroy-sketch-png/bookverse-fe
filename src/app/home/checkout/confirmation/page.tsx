'use client'

import {
	CheckCircleIcon,
	TruckIcon,
	ArrowLeftIcon,
	DownloadIcon,
	ShareIcon,
} from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'

const OrderConfirmationPage = () => {
	const [isMounted, setIsMounted] = useState(false)

	useEffect(() => {
		setIsMounted(true)
	}, [])

	const orderDetails = {
		id: 'BV-12345',
		date: 'September 7, 2025',
		total: 680000,
		items: [
			{ name: 'The Psychology of Money', quantity: 1, price: 210000 },
			{ name: 'The Midnight Library', quantity: 1, price: 180000 },
			{ name: 'Atomic Habits', quantity: 1, price: 250000 },
		],
		shipping: {
			estimatedDelivery: 'September 10-12, 2025',
			address: '123 Main St, Ho Chi Minh City',
		},
	}

	const recommendedProducts = [
		{ id: '1', title: 'Recommended Product 1', price: 100000 },
		{ id: '2', title: 'Recommended Product 2', price: 120000 },
		{ id: '3', title: 'Recommended Product 3', price: 150000 },
		{ id: '4', title: 'Recommended Product 4', price: 180000 },
	]

	if (!isMounted) {
		return (
			<div className='min-h-screen flex items-center justify-center bg-slate-50'>
				<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600'></div>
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

				<div className='bg-white rounded-lg sm:rounded-xl shadow-sm p-6 sm:p-8 md:p-12 text-center max-w-4xl mx-auto mb-8 sm:mb-12'>
					<div className='w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 bg-green-100 rounded-full flex items-center justify-center'>
						<CheckCircleIcon className='w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-green-600' />
					</div>

					<h1 className='text-2xl sm:text-3xl md:text-4xl font-bold text-green-600 mb-3 sm:mb-4'>
						Order Confirmed!
					</h1>
					<p className='text-lg sm:text-xl text-slate-700 mb-2'>
						Your order <strong>#{orderDetails.id}</strong> has been successfully
						placed.
					</p>
					<p className='text-slate-600 mb-6 sm:mb-8'>
						A confirmation email has been sent to your email address.
					</p>

					<div className='flex flex-col sm:flex-row gap-3 justify-center mb-6 sm:mb-8'>
						<button className='inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors text-sm sm:text-base'>
							<DownloadIcon className='w-4 h-4' />
							Download Invoice
						</button>
						<button className='inline-flex items-center justify-center gap-2 px-6 py-3 border border-slate-300 text-slate-700 font-semibold rounded-lg hover:bg-slate-50 transition-colors text-sm sm:text-base'>
							<ShareIcon className='w-4 h-4' />
							Share Order
						</button>
					</div>

					<div className='text-left border-t border-slate-200 pt-6 sm:pt-8'>
						<h3 className='text-lg sm:text-xl font-semibold text-slate-800 mb-4'>
							Order Details
						</h3>
						<div className='grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8'>
							<div>
								<div className='space-y-2 sm:space-y-3'>
									<p className='text-sm sm:text-base'>
										<strong className='text-slate-700'>Order ID:</strong>{' '}
										<span className='text-slate-600'>#{orderDetails.id}</span>
									</p>
									<p className='text-sm sm:text-base'>
										<strong className='text-slate-700'>Order Date:</strong>{' '}
										<span className='text-slate-600'>{orderDetails.date}</span>
									</p>
									<p className='text-sm sm:text-base'>
										<strong className='text-slate-700'>Total:</strong>{' '}
										<span className='text-indigo-600 font-semibold'>
											₫{orderDetails.total.toLocaleString()}
										</span>
									</p>
								</div>

								<div className='mt-4 sm:mt-6'>
									<strong className='text-slate-700 block mb-2 text-sm sm:text-base'>
										Items:
									</strong>
									<ul className='text-slate-600 space-y-1 text-sm sm:text-base'>
										{orderDetails.items.map((item, index) => (
											<li key={index}>
												{item.name} (x{item.quantity}) - ₫
												{item.price.toLocaleString()}
											</li>
										))}
									</ul>
								</div>
							</div>

							<div>
								<div className='flex items-start gap-2 mb-4'>
									<TruckIcon className='w-5 h-5 text-indigo-600 mt-0.5' />
									<div>
										<h4 className='font-semibold text-slate-800 text-sm sm:text-base'>
											Shipping Information
										</h4>
									</div>
								</div>
								<div className='space-y-2 sm:space-y-3 text-sm sm:text-base'>
									<p>
										<strong className='text-slate-700'>
											Estimated Delivery:
										</strong>{' '}
										<span className='text-slate-600'>
											{orderDetails.shipping.estimatedDelivery}
										</span>
									</p>
									<p>
										<strong className='text-slate-700'>
											Shipping Address:
										</strong>{' '}
										<span className='text-slate-600'>
											{orderDetails.shipping.address}
										</span>
									</p>
								</div>
							</div>
						</div>
					</div>

					<div className='flex flex-col sm:flex-row gap-3 justify-center mt-8 sm:mt-12'>
						<Link
							href='/account/orders'
							className='px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors text-center text-sm sm:text-base'
						>
							Track Order
						</Link>
						<Link
							href='/home/dashboard'
							className='px-6 py-3 border border-indigo-600 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-colors text-center text-sm sm:text-base'
						>
							Continue Shopping
						</Link>
					</div>
				</div>

				<section className='mt-8 sm:mt-12'>
					<div className='flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 sm:gap-0 mb-4 sm:mb-6'>
						<h3 className='text-xl sm:text-2xl font-bold text-slate-800'>
							Recommended Items
						</h3>
						<Link
							href='/categories'
							className='text-indigo-600 hover:text-indigo-700 font-medium text-sm sm:text-base'
						>
							See all →
						</Link>
					</div>

					<div className='grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6'>
						{recommendedProducts.map(product => (
							<Link
								key={product.id}
								href={`/product/${product.id}`}
								className='bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-200'
							>
								<div className='h-40 sm:h-48 bg-slate-200 flex items-center justify-center'>
									<span className='text-3xl sm:text-4xl'>📖</span>
								</div>
								<div className='p-4'>
									<h4 className='font-semibold text-slate-800 mb-2 text-sm sm:text-base line-clamp-2'>
										{product.title}
									</h4>
									<p className='text-indigo-600 font-bold text-sm sm:text-base'>
										₫{product.price.toLocaleString()}
									</p>
								</div>
							</Link>
						))}
					</div>
				</section>
			</div>
		</div>
	)
}

export default OrderConfirmationPage
