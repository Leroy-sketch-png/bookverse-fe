import { Metadata } from 'next'
import { Truck, Clock, MapPin, Package } from 'lucide-react'

export const metadata: Metadata = {
	title: 'Shipping Policy | BookVerse',
	description: 'Learn about BookVerse shipping options, delivery times, and tracking.',
}

export default function ShippingPolicyPage() {
	return (
		<div className='min-h-screen bg-linen'>
			<div className='max-w-4xl mx-auto px-4 py-12'>
				<h1 className='text-3xl font-bold text-charcoal mb-8'>Shipping Policy</h1>
				
				<div className='space-y-8'>
					{/* Shipping Options */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<Truck className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>Shipping Options</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<p>BookVerse connects buyers with individual sellers across Vietnam. Each seller manages their own shipping, which means:</p>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li><strong>Standard Shipping:</strong> 3-7 business days within Vietnam</li>
								<li><strong>Express Shipping:</strong> 1-3 business days (when offered by seller)</li>
								<li><strong>Free Shipping:</strong> Many sellers offer free shipping on orders over 200.000₫</li>
							</ul>
						</div>
					</section>

					{/* Delivery Times */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<Clock className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>Delivery Times</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<p>Delivery times depend on seller location and your shipping address:</p>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li><strong>Same City:</strong> 1-2 business days</li>
								<li><strong>Different Province:</strong> 3-5 business days</li>
								<li><strong>Remote Areas:</strong> 5-7 business days</li>
							</ul>
							<p className='text-sm text-stone mt-4'>
								Note: Delivery times are estimates and may vary during holidays or peak seasons.
							</p>
						</div>
					</section>

					{/* Tracking */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<MapPin className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>Order Tracking</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<p>Once your order ships, you&apos;ll receive:</p>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li>Email notification with tracking number</li>
								<li>Real-time tracking updates in your account</li>
								<li>Delivery confirmation notification</li>
							</ul>
							<p>Track your orders anytime from <a href='/home/my-account' className='text-burgundy hover:underline'>My Account → Orders</a>.</p>
						</div>
					</section>

					{/* Packaging */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<Package className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>Packaging</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<p>We require all sellers to package books securely to prevent damage during transit:</p>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li>Books wrapped in protective material</li>
								<li>Sturdy boxes or padded envelopes</li>
								<li>Waterproof packaging when necessary</li>
							</ul>
							<p>If you receive a damaged item, please report it within 24 hours of delivery.</p>
						</div>
					</section>

					{/* Contact */}
					<section className='bg-cream rounded-lg p-6 border border-burgundy/20'>
						<h2 className='text-lg font-semibold text-charcoal mb-2'>Questions?</h2>
						<p className='text-walnut'>
							For shipping inquiries, contact us at{' '}
							<a href='mailto:support@bookverse.com' className='text-burgundy hover:underline'>
								support@bookverse.com
							</a>
						</p>
					</section>
				</div>

				<p className='text-sm text-stone mt-8'>Last updated: January 2026</p>
			</div>
		</div>
	)
}
