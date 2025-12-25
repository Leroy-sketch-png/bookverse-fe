'use client'

import { ArrowLeftIcon, CreditCardIcon } from 'lucide-react'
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
	const [loading, setLoading] = useState(false)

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

	const handleStripeCheckout = async () => {
		try {
			setLoading(true)

			// Mock API call
			const res = await new Promise<{ checkoutUrl: string }>(resolve =>
				setTimeout(
					() => resolve({ checkoutUrl: '/mock-stripe-checkout' }),
					1000,
				),
			)

			// Redirect
			window.location.href = res.checkoutUrl
		} catch (error) {
			console.error('Stripe checkout failed', error)
		} finally {
			setLoading(false)
		}
	}

	return (
		<>
			{/* Back link mobile */}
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
				{/* Payment Section */}
				<div className='lg:col-span-2'>
					<div className='bg-white rounded-lg sm:rounded-xl shadow-sm'>
						<div className='p-4 sm:p-6'>
							<div className='flex items-center gap-2 mb-4'>
								<CreditCardIcon className='w-5 h-5 text-indigo-600' />
								<h2 className='text-lg sm:text-xl font-semibold text-slate-800'>
									Payment Method (Stripe)
								</h2>
							</div>

							<p className='text-sm text-slate-600 mb-4'>
								Click the button below to pay with Stripe. No card details
								required.
							</p>

							<button
								onClick={handleStripeCheckout}
								disabled={loading}
								className={`w-full sm:w-auto px-6 py-3 cursor-pointer rounded-lg font-semibold text-white transition-colors ${
									loading
										? 'bg-indigo-400 cursor-not-allowed'
										: 'bg-indigo-600 hover:bg-indigo-700'
								}`}
							>
								{loading ? 'Redirecting...' : 'Pay with Stripe'}
							</button>
						</div>
					</div>
				</div>

				{/* Order Summary */}
				<div className='lg:col-span-1'>
					<OrderSummary cartItems={cartItems} />
				</div>
			</div>
		</>
	)
}
