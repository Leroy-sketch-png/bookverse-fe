'use client'

import { CreditCardIcon, ArrowLeftIcon } from 'lucide-react'
import Link from 'next/link'
import { useState, useEffect } from 'react'
import CheckoutSteps from '../components/CheckoutSteps'
import OrderSummary from '../components/OrderSummary'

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

export default function PaymentPage() {
	const [cartItems, setCartItems] = useState<typeof sampleCartItems>([])
	const [isMounted, setIsMounted] = useState(false)

	useEffect(() => {
		setIsMounted(true)
		setCartItems(sampleCartItems)
	}, [])

	if (!isMounted) {
		return (
			<div className='min-h-screen flex items-center justify-center bg-slate-50'>
				<div className='animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600'></div>
			</div>
		)
	}

	return (
		<>
			<div className='md:hidden mb-4'>
				<Link
					href='/checkout/shipping'
					className='inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors'
				>
					<ArrowLeftIcon className='w-4 h-4' />
					<span className='text-sm font-medium'>Back to Shipping</span>
				</Link>
			</div>

			<CheckoutSteps currentStep={2} />

			<div className='grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8'>
				<div className='lg:col-span-2'>
					<div className='bg-white rounded-lg sm:rounded-xl shadow-sm'>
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
										<input type='checkbox' defaultChecked className='rounded' />
										Same as shipping address
									</label>
								</div>
							</div>
						</div>

						<div className='p-4 sm:p-6 border-t border-slate-200 bg-slate-50'>
							<div className='flex flex-col sm:flex-row gap-3 justify-between'>
								<Link
									href='../checkout/shipping'
									className='px-6 py-3 border border-slate-300 text-slate-700 rounded-lg font-semibold hover:bg-slate-100 transition-colors text-center text-sm sm:text-base'
								>
									Back to Shipping
								</Link>
								<Link
									href='../checkout/confirmation'
									className='px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors text-center text-sm sm:text-base'
								>
									Place Order & Pay
								</Link>
							</div>
						</div>
					</div>
				</div>

				<div className='lg:col-span-1'>
					<OrderSummary cartItems={cartItems} />
				</div>
			</div>
		</>
	)
}
