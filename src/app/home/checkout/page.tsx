'use client'

import {
	CreditCardIcon,
	TruckIcon,
	CheckCircleIcon,
	ArrowLeftIcon,
} from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import Image from 'next/image'

const sampleCartItems = [
	{
		id: '1',
		title: 'The Psychology of Money',
		author: 'Morgan Housel',
		price: 210000,
		quantity: 1,
		coverImage: null,
	},
	{
		id: '2',
		title: 'The Midnight Library',
		author: 'Matt Haig',
		price: 180000,
		quantity: 1,
		coverImage: null,
	},
	{
		id: '3',
		title: 'Atomic Habits',
		author: 'James Clear',
		price: 250000,
		quantity: 1,
		coverImage: null,
	},
]

const CheckoutPage = () => {
	const [cartItems, setCartItems] = useState<typeof sampleCartItems>([])
	const [currentStep, setCurrentStep] = useState(1)
	const [isMounted, setIsMounted] = useState(false)

	useEffect(() => {
		setIsMounted(true)
		setCartItems(sampleCartItems)
	}, [])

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

	const steps = [
		{ id: 1, name: 'Shipping', href: '/checkout/shipping' },
		{ id: 2, name: 'Payment', href: '/checkout/payment' },
		{ id: 3, name: 'Review', href: '/checkout/review' },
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
						href='/cart'
						className='inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors'
					>
						<ArrowLeftIcon className='w-4 h-4' />
						<span className='text-sm font-medium'>Back to Cart</span>
					</Link>
				</div>

				<div className='mb-6 md:mb-8'>
					<div className='flex justify-between items-center mb-4'>
						<h1 className='text-2xl sm:text-3xl font-bold text-slate-800'>
							Checkout
						</h1>
					</div>

					<div className='bg-white rounded-lg shadow-sm p-4'>
						<div className='flex justify-between items-center'>
							{steps.map((step, index) => (
								<div key={step.id} className='flex items-center flex-1'>
									<div className='flex flex-col items-center flex-1'>
										<div
											className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${
												currentStep >= step.id
													? 'bg-indigo-600 text-white'
													: 'bg-slate-200 text-slate-600'
											}`}
										>
											{currentStep > step.id ? (
												<CheckCircleIcon className='w-4 h-4' />
											) : (
												step.id
											)}
										</div>
										<span
											className={`text-xs mt-2 font-medium ${
												currentStep >= step.id
													? 'text-indigo-600'
													: 'text-slate-500'
											}`}
										>
											{step.name}
										</span>
									</div>
									{index < steps.length - 1 && (
										<div
											className={`flex-1 h-0.5 mx-2 ${
												currentStep > step.id ? 'bg-indigo-600' : 'bg-slate-200'
											}`}
										/>
									)}
								</div>
							))}
						</div>
					</div>
				</div>

				<div className='grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8'>
					<div className='lg:col-span-2'>
						<div className='bg-white rounded-lg sm:rounded-xl shadow-sm'>
							{currentStep === 1 && (
								<div className='p-4 sm:p-6'>
									<div className='flex items-center gap-2 mb-4'>
										<TruckIcon className='w-5 h-5 text-indigo-600' />
										<h2 className='text-lg sm:text-xl font-semibold text-slate-800'>
											Shipping Information
										</h2>
									</div>

									<div className='space-y-4'>
										<div>
											<label className='block text-sm font-medium text-slate-700 mb-2'>
												Full Name
											</label>
											<input
												type='text'
												placeholder='Enter your full name'
												className='w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm'
											/>
										</div>

										<div>
											<label className='block text-sm font-medium text-slate-700 mb-2'>
												Street Address
											</label>
											<input
												type='text'
												placeholder='123 Main St'
												className='w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm'
											/>
										</div>

										<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
											<div>
												<label className='block text-sm font-medium text-slate-700 mb-2'>
													City
												</label>
												<input
													type='text'
													placeholder='Ho Chi Minh City'
													className='w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm'
												/>
											</div>
											<div>
												<label className='block text-sm font-medium text-slate-700 mb-2'>
													District
												</label>
												<input
													type='text'
													placeholder='District 1'
													className='w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm'
												/>
											</div>
										</div>

										{/* Saved Addresses */}
										<div className='pt-4 border-t border-slate-200'>
											<h3 className='text-md font-semibold text-slate-800 mb-3'>
												Saved Addresses
											</h3>
											<select className='w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm'>
												<option>123 Main St, Anytown</option>
												<option>456 Oak Ave, Somecity</option>
											</select>
										</div>
									</div>
								</div>
							)}

							{currentStep === 2 && (
								<div className='p-4 sm:p-6'>
									<div className='flex items-center gap-2 mb-4'>
										<CreditCardIcon className='w-5 h-5 text-indigo-600' />
										<h2 className='text-lg sm:text-xl font-semibold text-slate-800'>
											Payment Method
										</h2>
									</div>

									<div className='space-y-4'>
										<div className='grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4'>
											<div className='border-2 border-indigo-600 bg-indigo-50 rounded-lg p-3 text-center cursor-pointer'>
												<div className='font-semibold text-indigo-600 text-sm'>
													Credit Card
												</div>
											</div>
											<div className='border border-slate-300 rounded-lg p-3 text-center cursor-pointer hover:border-slate-400'>
												<div className='font-semibold text-slate-700 text-sm'>
													PayPal
												</div>
											</div>
											<div className='border border-slate-300 rounded-lg p-3 text-center cursor-pointer hover:border-slate-400'>
												<div className='font-semibold text-slate-700 text-sm'>
													Apple Pay
												</div>
											</div>
										</div>

										<div>
											<label className='block text-sm font-medium text-slate-700 mb-2'>
												Card Number
											</label>
											<input
												type='text'
												placeholder='XXXX XXXX XXXX XXXX'
												className='w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm'
											/>
										</div>

										<div className='grid grid-cols-2 gap-4'>
											<div>
												<label className='block text-sm font-medium text-slate-700 mb-2'>
													Expiration Date
												</label>
												<input
													type='text'
													placeholder='MM/YY'
													className='w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm'
												/>
											</div>
											<div>
												<label className='block text-sm font-medium text-slate-700 mb-2'>
													CVV
												</label>
												<input
													type='text'
													placeholder='XXX'
													className='w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm'
												/>
											</div>
										</div>

										<div className='pt-4 border-t border-slate-200'>
											<h3 className='text-md font-semibold text-slate-800 mb-3'>
												Billing Address
											</h3>
											<label className='flex items-center gap-2 text-sm text-slate-700'>
												<input
													type='checkbox'
													defaultChecked
													className='rounded'
												/>
												Same as shipping address
											</label>
										</div>
									</div>
								</div>
							)}

							<div className='p-4 sm:p-6 border-t border-slate-200 bg-slate-50'>
								<div className='flex flex-col sm:flex-row gap-3 justify-between'>
									<Link
										href={currentStep === 1 ? '/home/cart' : '/home/cart'}
										className='px-6 py-3 border border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-slate-100 transition-colors text-center text-sm sm:text-base'
									>
										{currentStep === 1 ? 'Back to Cart' : 'Back to Shipping'}
									</Link>
									<button
										onClick={() => setCurrentStep(currentStep + 1)}
										className='px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors text-sm sm:text-base'
									>
										{currentStep === 2
											? 'Proceed to Review'
											: 'Continue to Payment'}
									</button>
								</div>
							</div>
						</div>
					</div>

					<div className='lg:col-span-1'>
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
											<p className='text-slate-600 text-xs'>
												Qty: {item.quantity}
											</p>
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
					</div>
				</div>
			</div>
		</div>
	)
}

export default CheckoutPage
