import { Metadata } from 'next'
import { CreditCard, Shield, Banknote, Smartphone } from 'lucide-react'

export const metadata: Metadata = {
	title: 'Payment Methods | BookVerse',
	description: 'Accepted payment methods, security, and billing information for BookVerse.',
}

export default function PaymentMethodsPage() {
	return (
		<div className='min-h-screen bg-linen'>
			<div className='max-w-4xl mx-auto px-4 py-12'>
				<h1 className='text-3xl font-bold text-charcoal mb-8'>Payment Methods</h1>
				
				<div className='space-y-8'>
					{/* Accepted Methods */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<CreditCard className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>Accepted Payment Methods</h2>
						</div>
						<div className='grid md:grid-cols-2 gap-6'>
							<div className='space-y-3'>
								<h3 className='font-medium text-charcoal'>Credit & Debit Cards</h3>
								<ul className='list-disc list-inside space-y-1 text-walnut ml-4'>
									<li>Visa</li>
									<li>Mastercard</li>
									<li>JCB</li>
									<li>American Express</li>
								</ul>
							</div>
							<div className='space-y-3'>
								<h3 className='font-medium text-charcoal'>Local Payment Methods</h3>
								<ul className='list-disc list-inside space-y-1 text-walnut ml-4'>
									<li>Bank Transfer (ATM/Internet Banking)</li>
									<li>MoMo Wallet</li>
									<li>ZaloPay</li>
									<li>VNPay QR</li>
								</ul>
							</div>
						</div>
					</section>

					{/* Security */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<Shield className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>Payment Security</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<p>Your payment information is always secure with BookVerse:</p>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li><strong>Stripe Processing:</strong> Payments are processed by Stripe, a PCI-DSS Level 1 certified provider</li>
								<li><strong>256-bit SSL Encryption:</strong> All transactions are encrypted end-to-end</li>
								<li><strong>No Card Storage:</strong> We never store your full card details on our servers</li>
								<li><strong>3D Secure:</strong> Additional verification for supported cards</li>
							</ul>
							<div className='flex items-center gap-4 mt-4 pt-4 border-t'>
								<div className='bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium'>
									✓ PCI Compliant
								</div>
								<div className='bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium'>
									✓ SSL Secured
								</div>
							</div>
						</div>
					</section>

					{/* How Payment Works */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<Banknote className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>How Payment Works</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<ol className='list-decimal list-inside space-y-3 ml-4'>
								<li><strong>Secure Checkout:</strong> Your payment is authorized when you place your order</li>
								<li><strong>Funds Held:</strong> Money is held securely until the seller ships your order</li>
								<li><strong>Seller Paid:</strong> Funds are released to the seller after delivery confirmation</li>
								<li><strong>Buyer Protection:</strong> If there&apos;s an issue, funds can be refunded to you</li>
							</ol>
							<p className='text-sm text-stone mt-4'>
								This escrow-style system protects both buyers and sellers.
							</p>
						</div>
					</section>

					{/* Mobile Payments */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<Smartphone className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>Mobile Wallet Payments</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<p>For Vietnamese customers, we support popular e-wallets:</p>
							<div className='grid grid-cols-3 gap-4 mt-4'>
								<div className='bg-pink-50 border border-pink-200 rounded-lg p-4 text-center'>
									<span className='font-semibold text-pink-600'>MoMo</span>
								</div>
								<div className='bg-blue-50 border border-blue-200 rounded-lg p-4 text-center'>
									<span className='font-semibold text-blue-600'>ZaloPay</span>
								</div>
								<div className='bg-red-50 border border-red-200 rounded-lg p-4 text-center'>
									<span className='font-semibold text-red-600'>VNPay</span>
								</div>
							</div>
							<p className='text-sm text-stone mt-4'>
								E-wallet payments are processed instantly with no additional fees.
							</p>
						</div>
					</section>

					{/* Currency */}
					<section className='bg-cream rounded-lg p-6 border border-burgundy/20'>
						<h2 className='text-lg font-semibold text-charcoal mb-2'>Currency</h2>
						<p className='text-walnut'>
							All prices on BookVerse are displayed in <strong>Vietnamese Dong (₫)</strong>. 
							International cards will be charged in VND, and your bank may apply currency conversion fees.
						</p>
					</section>

					{/* Contact */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<h2 className='text-lg font-semibold text-charcoal mb-2'>Payment Questions?</h2>
						<p className='text-walnut'>
							For billing inquiries, contact us at{' '}
							<a href='mailto:billing@bookverse.com' className='text-burgundy hover:underline'>
								billing@bookverse.com
							</a>
						</p>
					</section>
				</div>

				<p className='text-sm text-stone mt-8'>Last updated: January 2026</p>
			</div>
		</div>
	)
}
