'use client'

import { TruckIcon, ArrowLeftIcon, PlusIcon, CheckIcon, Loader2, AlertCircle } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import CheckoutSteps from '../components/CheckoutSteps'
import OrderSummary from '../components/OrderSummary'
import {
	useCreateCheckoutSession,
	useCheckoutSession,
	useShippingAddresses,
	useUpdateCheckout,
} from '@/hooks/use-checkout'
import { useCart } from '@/hooks/use-cart'
import { useAuthStore } from '@/store'
import routes from '@/configs/routes'
import type { CreateShippingAddressRequest } from '@/lib/@types/checkout.type'

export default function ShippingPage() {
	const router = useRouter()
	const { hasHydrated, isLoggedIn } = useAuthStore()
	const [sessionId, setSessionId] = useState<string | null>(null)
	const [selectedAddressId, setSelectedAddressId] = useState<number | null>(null)
	const [showNewAddressForm, setShowNewAddressForm] = useState(false)
	const [isRedirecting, setIsRedirecting] = useState(false)
	const [sessionCreationFailed, setSessionCreationFailed] = useState(false)
	const [newAddress, setNewAddress] = useState<CreateShippingAddressRequest>({
		fullName: '',
		phoneNumber: '',
		addressLine1: '',
		addressLine2: '',
		city: '',
		postalCode: '',
		country: 'Vietnam',
		isDefault: false,
	})

	// ALL HOOKS MUST BE CALLED BEFORE ANY CONDITIONAL RETURNS (React rules)
	const createSession = useCreateCheckoutSession()
	const { data: session, isLoading: sessionLoading, isError: sessionError } = useCheckoutSession(sessionId)
	const { data: addresses, isLoading: addressesLoading } = useShippingAddresses()
	const { data: cart, isLoading: cartLoading } = useCart()
	const updateCheckout = useUpdateCheckout(sessionId || '')

	// Auth guard - redirect guests to login with return URL
	useEffect(() => {
		if (hasHydrated && !isLoggedIn) {
			setIsRedirecting(true)
			sessionStorage.setItem('redirectAfterLogin', '/home/checkout/shipping')
			router.replace(routes.logIn)
		}
	}, [hasHydrated, isLoggedIn, router])

	// Create session on mount (only for authenticated users)
	useEffect(() => {
		if (!hasHydrated || !isLoggedIn) return
		
		const storedSessionId = sessionStorage.getItem('checkoutSessionId')
		if (storedSessionId) {
			setSessionId(storedSessionId)
		} else {
			createSession.mutate(undefined, {
				onSuccess: (data) => {
					setSessionCreationFailed(false)
					const sessionIdStr = String(data.sessionId)
					setSessionId(sessionIdStr)
					sessionStorage.setItem('checkoutSessionId', sessionIdStr)
					if (data.selectedAddressId) {
						setSelectedAddressId(data.selectedAddressId)
					}
				},
				onError: () => {
					setSessionCreationFailed(true)
				},
			})
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [hasHydrated, isLoggedIn])

	// Handle stale session (404) - clear and create new
	useEffect(() => {
		if (sessionError && sessionId && !createSession.isPending) {
			// Session was stale/deleted - silently recreate
			sessionStorage.removeItem('checkoutSessionId')
			setSessionId(null)
			createSession.mutate(undefined, {
				onSuccess: (data) => {
					const sessionIdStr = String(data.sessionId)
					setSessionId(sessionIdStr)
					sessionStorage.setItem('checkoutSessionId', sessionIdStr)
					if (data.selectedAddressId) {
						setSelectedAddressId(data.selectedAddressId)
					}
				},
			})
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [sessionError, sessionId])

	// Set default address when addresses load
	useEffect(() => {
		if (addresses && addresses.length > 0 && !selectedAddressId) {
			const defaultAddr = addresses.find(a => a.isDefault)
			if (defaultAddr) {
				setSelectedAddressId(defaultAddr.id)
			} else {
				setSelectedAddressId(addresses[0].id)
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [addresses])

	// Sync with session
	useEffect(() => {
		if (session?.selectedAddressId && !selectedAddressId) {
			setSelectedAddressId(session.selectedAddressId)
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [session])

	// P0 #7: Check session expiration
	useEffect(() => {
		if (session?.expiresAt) {
			const expiresAt = new Date(session.expiresAt)
			if (expiresAt < new Date()) {
				sessionStorage.removeItem('checkoutSessionId')
				toast.info('Your checkout session has expired. Please start again from your cart.', {
					position: 'bottom-right',
				})
				router.replace('/home/cart')
			}
		}
	}, [session, router])

	// Empty cart guard - redirect to cart if no items
	useEffect(() => {
		if (!cartLoading && cart && (!cart.cartItems || cart.cartItems.length === 0)) {
			router.push('/home/cart')
		}
	}, [cart, cartLoading, router])

	// CONDITIONAL RETURNS AFTER ALL HOOKS
	if (!hasHydrated || isRedirecting) {
		return (
			<div className='min-h-[60vh] flex items-center justify-center'>
				<div className='flex flex-col items-center gap-4'>
					<Loader2 className='w-10 h-10 animate-spin text-burgundy' />
					<p className='text-stone text-sm'>
						{isRedirecting ? 'Redirecting to login...' : 'Loading...'}
					</p>
				</div>
			</div>
		)
	}

	if (!isLoggedIn) {
		return null
	}

	const handleContinue = () => {
		if (!sessionId || !selectedAddressId) return

		// Update session with selected address
		updateCheckout.mutate(
			{ shippingAddressId: selectedAddressId },
			{
				onSuccess: () => {
					router.push('/home/checkout/payment')
				},
			}
		)
	}

	const handleAddNewAddress = () => {
		if (!sessionId) return

		// Add new address via checkout update (inline)
		updateCheckout.mutate(
			{
				shippingAddress: {
					...newAddress,
					saveForFuture: true,
				},
			},
			{
				onSuccess: (updatedSession) => {
					toast.success('Address saved!')
					setShowNewAddressForm(false)
					if (updatedSession.selectedAddressId) {
						setSelectedAddressId(updatedSession.selectedAddressId)
					}
					// Reset form
					setNewAddress({
						fullName: '',
						phoneNumber: '',
						addressLine1: '',
						addressLine2: '',
						city: '',
						postalCode: '',
						country: 'Vietnam',
						isDefault: false,
					})
				},
			}
		)
	}

	const isLoading = createSession.isPending || sessionLoading || addressesLoading || cartLoading
	
	// Helper: session not ready means buttons should be disabled
	const sessionNotReady = !sessionId || createSession.isPending || sessionCreationFailed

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

	// Session creation failed - show error with retry
	if (sessionCreationFailed) {
		const handleRetry = () => {
			setSessionCreationFailed(false)
			createSession.mutate(undefined, {
				onSuccess: (data) => {
					setSessionCreationFailed(false)
					const sessionIdStr = String(data.sessionId)
					setSessionId(sessionIdStr)
					sessionStorage.setItem('checkoutSessionId', sessionIdStr)
					if (data.selectedAddressId) {
						setSelectedAddressId(data.selectedAddressId)
					}
				},
				onError: () => {
					setSessionCreationFailed(true)
				},
			})
		}
		
		return (
			<div className='min-h-screen flex items-center justify-center bg-parchment'>
				<div className='text-center max-w-md px-6'>
					<AlertCircle className='h-16 w-16 text-destructive mx-auto mb-4' />
					<h2 className='text-xl font-semibold text-walnut mb-2'>Unable to Start Checkout</h2>
					<p className='text-stone mb-6'>
						We couldn&apos;t create your checkout session. This might be a temporary issue.
					</p>
					<div className='flex gap-3 justify-center'>
						<Link
							href='/home/cart'
							className='px-6 py-3 border border-stone text-walnut rounded-lg font-semibold hover:bg-linen transition-colors'
						>
							Back to Cart
						</Link>
						<button
							onClick={handleRetry}
							disabled={createSession.isPending}
							className='px-6 py-3 bg-burgundy text-white rounded-lg font-semibold hover:bg-burgundy/90 transition-colors disabled:opacity-50'
						>
							{createSession.isPending ? 'Retrying...' : 'Try Again'}
						</button>
					</div>
				</div>
			</div>
		)
	}

	// Empty cart guard - show loading while useEffect redirects
	if (!cart?.cartItems || cart.cartItems.length === 0) {
		return (
			<div className='min-h-screen flex items-center justify-center bg-parchment'>
				<Loader2 className='h-12 w-12 animate-spin text-burgundy' />
			</div>
		)
	}

	return (
		<>
			<div className='md:hidden mb-4'>
				<Link
					href='/home/cart'
					className='inline-flex items-center gap-2 text-walnut hover:text-charcoal transition-colors'
				>
					<ArrowLeftIcon className='w-4 h-4' />
					<span className='text-sm font-medium'>Back to Cart</span>
				</Link>
			</div>

			<CheckoutSteps currentStep={1} expiresAt={session?.expiresAt} />

			<div className='grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8'>
				<div className='lg:col-span-2'>
					<div className='bg-white rounded shadow-literary'>
						<div className='p-4 sm:p-6'>
							<div className='flex items-center gap-2 mb-4'>
								<TruckIcon className='w-5 h-5 text-burgundy' />
								<h2 className='text-lg sm:text-xl font-semibold text-charcoal'>
									Shipping Address
								</h2>
							</div>

							{/* Saved Addresses */}
							{addresses && addresses.length > 0 && !showNewAddressForm && (
								<div className='space-y-3 mb-4'>
									{addresses.map((addr) => (
										<div
											key={addr.id}
											onClick={() => setSelectedAddressId(addr.id)}
											onKeyDown={(e) => {
												if (e.key === 'Enter' || e.key === ' ') {
													e.preventDefault()
													setSelectedAddressId(addr.id)
												}
											}}
											role="radio"
											aria-checked={selectedAddressId === addr.id}
											tabIndex={0}
											className={`p-4 border-2 rounded-lg cursor-pointer transition-all focus:outline-none focus:ring-2 focus:ring-burgundy ${
												selectedAddressId === addr.id
													? 'border-burgundy bg-burgundy/5'
													: 'border-linen hover:border-stone'
											}`}
										>
											<div className='flex items-start justify-between'>
												<div className='flex-1'>
													<div className='flex items-center gap-2'>
														<span className='font-medium text-charcoal'>{addr.fullName}</span>
														{addr.isDefault && (
															<span className='text-xs bg-burgundy/10 text-burgundy px-2 py-0.5 rounded'>
																Default
															</span>
														)}
													</div>
													<p className='text-sm text-walnut mt-1'>{addr.phoneNumber}</p>
													<p className='text-sm text-walnut'>
														{addr.addressLine1}
														{addr.addressLine2 && `, ${addr.addressLine2}`}
													</p>
													<p className='text-sm text-walnut'>
														{addr.city}, {addr.postalCode}
													</p>
												</div>
												{selectedAddressId === addr.id && (
													<CheckIcon className='w-5 h-5 text-burgundy' />
												)}
											</div>
										</div>
									))}

									<button
										type='button'
										onClick={() => setShowNewAddressForm(true)}
										className='w-full p-4 border-2 border-dashed border-stone rounded-lg text-walnut hover:border-burgundy/60 hover:text-burgundy transition-colors flex items-center justify-center gap-2'
									>
										<PlusIcon className='w-5 h-5' />
										<span>Add New Address</span>
									</button>
								</div>
							)}

							{/* New Address Form */}
							{(showNewAddressForm || (!addresses || addresses.length === 0)) && (
								<div className='space-y-4'>
									<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
										<div>
											<label className='block text-sm font-medium text-walnut mb-2'>
												Full Name *
											</label>
											<input
												type='text'
												autoComplete='name'
												value={newAddress.fullName}
												onChange={(e) => setNewAddress({ ...newAddress, fullName: e.target.value })}
												placeholder='Enter your full name'
												className='w-full px-3 py-2 border border-stone rounded-lg focus:ring-2 focus:ring-burgundy focus:border-burgundy text-sm'
											/>
										</div>
										<div>
											<label className='block text-sm font-medium text-walnut mb-2'>
												Phone Number *
											</label>
											<input
												type='tel'
												autoComplete='tel'
												value={newAddress.phoneNumber}
												onChange={(e) => {
													// Only allow digits, max 10 chars
													const cleaned = e.target.value.replace(/\D/g, '').slice(0, 10)
													setNewAddress({ ...newAddress, phoneNumber: cleaned })
												}}
												placeholder='0901234567'
												className='w-full px-3 py-2 border border-stone rounded-lg focus:ring-2 focus:ring-burgundy focus:border-burgundy text-sm'
											/>
											<p className='text-xs text-stone mt-1'>
												10 digits, e.g., 0901234567 (no +84 prefix)
											</p>
										</div>
									</div>

									<div>
										<label className='block text-sm font-medium text-walnut mb-2'>
											Street Address *
										</label>
										<input
											type='text'
											autoComplete='street-address'
											value={newAddress.addressLine1}
											onChange={(e) => setNewAddress({ ...newAddress, addressLine1: e.target.value })}
											placeholder='123 Nguyen Hue Street'
											className='w-full px-3 py-2 border border-stone rounded-lg focus:ring-2 focus:ring-burgundy focus:border-burgundy text-sm'
										/>
									</div>

									<div>
										<label className='block text-sm font-medium text-walnut mb-2'>
											Apartment, Suite, etc. (optional)
										</label>
										<input
											type='text'
											autoComplete='address-line2'
											value={newAddress.addressLine2 || ''}
											onChange={(e) => setNewAddress({ ...newAddress, addressLine2: e.target.value })}
											placeholder='Apartment 5B'
											className='w-full px-3 py-2 border border-stone rounded-lg focus:ring-2 focus:ring-burgundy focus:border-burgundy text-sm'
										/>
									</div>

									<div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
										<div>
											<label className='block text-sm font-medium text-walnut mb-2'>
												City *
											</label>
											<input
												type='text'
												autoComplete='address-level2'
												value={newAddress.city}
												onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })}
												placeholder='Ho Chi Minh City'
												className='w-full px-3 py-2 border border-stone rounded-lg focus:ring-2 focus:ring-burgundy focus:border-burgundy text-sm'
											/>
										</div>
										<div>
											<label className='block text-sm font-medium text-walnut mb-2'>
												Postal Code
											</label>
											<input
												type='text'
												autoComplete='postal-code'
												value={newAddress.postalCode || ''}
												onChange={(e) => setNewAddress({ ...newAddress, postalCode: e.target.value })}
												placeholder='700000'
												className='w-full px-3 py-2 border border-stone rounded-lg focus:ring-2 focus:ring-burgundy focus:border-burgundy text-sm'
											/>
										</div>
									</div>

									{/* Save/Cancel buttons - always show Save for new address */}
									<div className='flex gap-3 pt-2'>
										{addresses && addresses.length > 0 && (
											<button
												type='button'
												onClick={() => setShowNewAddressForm(false)}
												className='px-4 py-2 border border-stone text-walnut rounded-lg hover:bg-linen transition-colors text-sm'
											>
												Cancel
											</button>
										)}
										<button
											type='button'
											onClick={handleAddNewAddress}
												disabled={sessionNotReady || !newAddress.fullName || !newAddress.phoneNumber || newAddress.phoneNumber.length !== 10 || !newAddress.addressLine1 || !newAddress.city || updateCheckout.isPending}
											className='px-4 py-2 bg-burgundy text-white rounded-lg hover:bg-burgundy/90 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed'
										>
											{updateCheckout.isPending ? 'Saving...' : 'Save Address'}
										</button>
									</div>
								</div>
							)}
						</div>

						<div className='p-4 sm:p-6 border-t border-linen bg-parchment'>
							<div className='flex flex-col sm:flex-row gap-3 justify-between'>
								<Link
									href='/home/cart'
									className='px-6 py-3 border border-stone text-walnut rounded-lg font-semibold hover:bg-linen transition-colors text-center text-sm sm:text-base'
								>
									Back to Cart
								</Link>
								<button
									type='button'
									onClick={handleContinue}
									disabled={sessionNotReady || !selectedAddressId || updateCheckout.isPending}
									className='px-6 py-3 bg-burgundy text-white rounded-lg font-semibold hover:bg-burgundy/90 transition-colors text-center text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed'
								>
									{updateCheckout.isPending ? 'Saving...' : 'Continue to Payment'}
								</button>
							</div>
						</div>
					</div>
				</div>

				<div className='lg:col-span-1'>
					<OrderSummary 
						cart={cart || null} 
						discount={session?.voucher?.discountAmount ?? cart?.summary?.discount} 
						shippingAddress={addresses?.find(a => a.id === selectedAddressId)}
					/>
				</div>
			</div>
		</>
	)
}
