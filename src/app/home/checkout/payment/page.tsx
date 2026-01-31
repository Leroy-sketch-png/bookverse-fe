'use client'

import { ArrowLeftIcon, CreditCardIcon, ShieldCheckIcon, LockIcon, Loader2, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import { AxiosError } from 'axios'
import CheckoutSteps from '../components/CheckoutSteps'
import OrderSummary from '../components/OrderSummary'
import {
	useCheckoutSession,
	useCompleteCheckout,
	useConfirmPayment,
	useShippingAddresses,
} from '@/hooks/use-checkout'
import { useCart } from '@/hooks/use-cart'
import { useAuthStore } from '@/store'
import routes from '@/configs/routes'
import { formatCurrency } from '@/lib/utils'

export default function PaymentPage() {
	const router = useRouter()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const [sessionId, setSessionId] = useState<string | null>(null)
	const [paymentError, setPaymentError] = useState<string | null>(null)

	// Auth guard - redirect guests to login
	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			router.push(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	// Get session from sessionStorage
	useEffect(() => {
		if (!hasHydrated || !isLoggedIn) return
		
		const storedSessionId = sessionStorage.getItem('checkoutSessionId')
		if (storedSessionId) {
			setSessionId(storedSessionId)
		} else {
			// No session - redirect back to shipping
			router.push('/home/checkout/shipping')
		}
	}, [router, hasHydrated, isLoggedIn])

	const { data: session, isLoading: sessionLoading, isError: sessionError } = useCheckoutSession(sessionId)
	const { data: cart, isLoading: cartLoading } = useCart()
	const { data: addresses } = useShippingAddresses()
	const completeCheckout = useCompleteCheckout(sessionId || '')
	const confirmPayment = useConfirmPayment()

	// Handle stale session - redirect to shipping to create new session
	useEffect(() => {
		if (sessionError && sessionId) {
			console.log('[Payment] Session not found (stale), redirecting to shipping...')
			sessionStorage.removeItem('checkoutSessionId')
			toast.info('Your checkout session has expired. Starting fresh.', { position: 'bottom-right' })
			router.push('/home/checkout/shipping')
		}
	}, [sessionError, sessionId, router])

	// Validate session has shipping address - redirect if missing
	useEffect(() => {
		if (session && !session.selectedAddressId) {
			router.push('/home/checkout/shipping')
		}
	}, [session, router])

	// Check if session has expired
	useEffect(() => {
		if (session && session.expiresAt) {
			const expiresAt = new Date(session.expiresAt)
			if (expiresAt < new Date()) {
				// Session expired - clear and redirect with explanation
				sessionStorage.removeItem('checkoutSessionId')
				toast.info('Your checkout session has expired. Please start again from your cart.', {
					position: 'bottom-right',
				})
				router.push('/home/cart')
			}
		}
	}, [session, router])

	// Handle stale session - redirect to shipping to create new session
	useEffect(() => {
		if (sessionError && sessionId) {
			console.log('[Payment] Session not found (stale), redirecting to shipping...')
			sessionStorage.removeItem('checkoutSessionId')
			toast.info('Your checkout session has expired. Starting fresh.', { position: 'bottom-right' })
			router.push('/home/checkout/shipping')
		}
	}, [sessionError, sessionId, router])

	const handleStripeCheckout = async () => {
		if (!sessionId) return

		try {
			// Step 1: Complete checkout and get payment intent
			const result = await completeCheckout.mutateAsync({ paymentMethod: 'stripe' })

			// Step 2: In DEMO MODE, skip Stripe verification - order is already created
			// The backend's completeCheckout already handles demo payment simulation
			if (result.demoMode) {
				// Demo mode: Order is already in PROCESSING state, skip verification
				toast.success('Payment successful! (Demo Mode)', { position: 'bottom-right' })
				sessionStorage.removeItem('checkoutSessionId')
				router.push(`/home/checkout/confirmation?orderId=${result.orderId}&orderNumber=${result.orderNumber}`)
				return
			}

			// Step 3: PRODUCTION ONLY - Verify payment with backend
			await confirmPayment.mutateAsync({
				paymentIntentId: result.paymentIntent.id,
				orderId: result.orderId,
			})

			// Clear session and redirect to confirmation
			sessionStorage.removeItem('checkoutSessionId')
			router.push(`/home/checkout/confirmation?orderId=${result.orderId}&orderNumber=${result.orderNumber}`)
		} catch (error) {
			console.error('Checkout failed:', error)
			
			// P0 Fix: Provide user-friendly error feedback instead of silent failure
			let errorMessage = 'Payment failed. Please try again.'
			
			if (error instanceof AxiosError) {
				const status = error.response?.status
				const backendMessage = error.response?.data?.message
				
				switch (status) {
					case 402:
						// Card declined or payment failed
						errorMessage = 'Your card was declined. Please check your card details or try a different payment method.'
						break
					case 409:
						// Already processed (idempotency conflict)
						errorMessage = 'This payment has already been processed. Please check your order history.'
						break
					case 400:
						// Invalid session or request
						errorMessage = backendMessage || 'Your checkout session is invalid. Please start again.'
						// Clear invalid session
						sessionStorage.removeItem('checkoutSessionId')
						break
					case 401:
					case 403:
						// Auth issue during payment
						errorMessage = 'Your session has expired. Please log in again.'
						break
					case 503:
					case 504:
						// Payment provider temporarily unavailable
						errorMessage = 'Payment service is temporarily unavailable. Please try again in a few minutes.'
						break
					default:
						errorMessage = backendMessage || 'An unexpected error occurred. Please try again.'
				}
			}
			
			setPaymentError(errorMessage)
			toast.error(errorMessage)
		}
	}

	const isLoading = sessionLoading || cartLoading || !sessionId
	const isProcessing = completeCheckout.isPending || confirmPayment.isPending

	// Show loading while auth is hydrating or redirecting
	if (!hasHydrated || !isLoggedIn) {
		return (
			<div className='min-h-screen flex items-center justify-center bg-parchment'>
				<Loader2 className='h-12 w-12 animate-spin text-burgundy' />
			</div>
		)
	}

	if (isLoading) {
		return (
			<div className='min-h-screen flex items-center justify-center bg-parchment'>
				<Loader2 className='h-12 w-12 animate-spin text-burgundy' />
			</div>
		)
	}

	// Show loading while redirecting (handled by useEffect above)
	if (session && !session.selectedAddressId) {
		return (
			<div className='min-h-screen flex items-center justify-center bg-parchment'>
				<Loader2 className='h-12 w-12 animate-spin text-burgundy' />
			</div>
		)
	}

	// Show loading while redirecting due to expired session
	if (session && session.expiresAt && new Date(session.expiresAt) < new Date()) {
		return (
			<div className='min-h-screen flex items-center justify-center bg-parchment'>
				<Loader2 className='h-12 w-12 animate-spin text-burgundy' />
			</div>
		)
	}

	const selectedAddress = addresses?.find(
		a => a.id === session?.selectedAddressId
	)

	return (
		<>
			{/* Back link mobile */}
			<div className='md:hidden mb-4'>
				<Link
					href='/home/checkout/shipping'
					className='inline-flex items-center gap-2 text-walnut hover:text-charcoal transition-colors'
				>
					<ArrowLeftIcon className='w-4 h-4' />
					<span className='text-sm font-medium'>Back to Shipping</span>
				</Link>
			</div>

			<CheckoutSteps currentStep={2} expiresAt={session?.expiresAt} />

			<div className='grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8'>
				{/* Payment Section */}
				<div className='lg:col-span-2 space-y-4'>
					{/* Shipping Address Summary */}
					{selectedAddress && (
						<div className='bg-white rounded shadow-literary p-4 sm:p-6'>
							<div className='flex items-center justify-between mb-3'>
								<h3 className='font-semibold text-charcoal'>Shipping To</h3>
								<Link
									href='/home/checkout/shipping'
									className='text-sm text-burgundy hover:text-burgundy'
								>
									Change
								</Link>
							</div>
							<div className='text-sm text-walnut'>
								<p className='font-medium text-charcoal'>{selectedAddress.fullName}</p>
								<p>{selectedAddress.phoneNumber}</p>
								<p>{selectedAddress.addressLine1}</p>
								{selectedAddress.addressLine2 && <p>{selectedAddress.addressLine2}</p>}
								<p>{selectedAddress.city}, {selectedAddress.postalCode}</p>
							</div>
						</div>
					)}

					{/* Payment Method */}
					<div className='bg-white rounded shadow-literary'>
						<div className='p-4 sm:p-6'>
							<div className='flex items-center gap-2 mb-4'>
								<CreditCardIcon className='w-5 h-5 text-burgundy' />
								<h2 className='text-lg sm:text-xl font-semibold text-charcoal'>
									Payment Method
								</h2>
							</div>

							{/* Stripe Payment Option */}
							<div className='border-2 border-burgundy bg-burgundy/5 rounded-lg p-4 mb-4'>
								<div className='flex items-center gap-3'>
									<div className='w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm'>
										<span className='text-xl'>💳</span>
									</div>
									<div className='flex-1'>
										<p className='font-medium text-charcoal'>Pay with Card (Stripe)</p>
										<p className='text-sm text-walnut'>Visa, Mastercard, Amex, and more</p>
									</div>
								</div>
							</div>

							{/* Security Badges */}
							<div className='flex items-center gap-4 text-sm text-stone mb-6'>
								<div className='flex items-center gap-1'>
									<LockIcon className='w-4 h-4' />
									<span>SSL Encrypted</span>
								</div>
								<div className='flex items-center gap-1'>
									<ShieldCheckIcon className='w-4 h-4' />
									<span>Secure Payment</span>
								</div>
							</div>

							<p className='text-sm text-walnut mb-6'>
								You will be redirected to Stripe&apos;s secure checkout to complete your payment.
								Your card details are never stored on our servers.
							</p>

							{/* P0 Fix: Payment Error Display */}
							{paymentError && (
								<div className='flex items-start gap-3 p-4 mb-6 bg-red-50 border border-red-200 rounded-lg'>
									<AlertCircle className='w-5 h-5 text-red-600 flex-shrink-0 mt-0.5' />
									<div>
										<p className='font-medium text-red-800'>Payment Failed</p>
										<p className='text-sm text-red-700 mt-1'>{paymentError}</p>
									</div>
								</div>
							)}

							<div className='flex flex-col sm:flex-row gap-3'>
								<Link
									href='/home/checkout/shipping'
									className='px-6 py-3 border border-stone text-walnut rounded-lg font-semibold hover:bg-linen transition-colors text-center text-sm sm:text-base'
								>
									Back
								</Link>
								<button
									type='button'
									onClick={() => {
										setPaymentError(null) // Clear previous error on retry
										handleStripeCheckout()
									}}
									disabled={isProcessing}
									className={`flex-1 px-6 py-3 cursor-pointer rounded-lg font-semibold text-white transition-colors ${
										isProcessing
											? 'bg-burgundy/60 cursor-not-allowed'
											: paymentError
												? 'bg-error hover:bg-error/90'
												: 'bg-burgundy hover:bg-burgundy/90'
									}`}
								>
									{isProcessing ? 'Processing...' : paymentError ? 'Try Again' : `Thanh toán ${formatCurrency(cart?.summary?.total || 0)}`}
								</button>
							</div>
						</div>
					</div>
				</div>

				{/* Order Summary */}
				<div className='lg:col-span-1'>
					<OrderSummary 
						cart={cart || null} 
						discount={session?.voucher?.discountAmount ?? cart?.summary?.discount} 
						shippingAddress={selectedAddress}
					/>
				</div>
			</div>
		</>
	)
}
