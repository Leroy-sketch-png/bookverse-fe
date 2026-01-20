import { Metadata } from 'next'
import { RotateCcw, Clock, AlertCircle, CheckCircle } from 'lucide-react'

export const metadata: Metadata = {
	title: 'Returns & Refunds | BookVerse',
	description: 'BookVerse return policy, refund process, and buyer protection.',
}

export default function ReturnsPolicyPage() {
	return (
		<div className='min-h-screen bg-linen'>
			<div className='max-w-4xl mx-auto px-4 py-12'>
				<h1 className='text-3xl font-bold text-charcoal mb-8'>Returns & Refunds</h1>
				
				<div className='space-y-8'>
					{/* Return Policy */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<RotateCcw className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>Return Policy</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<p>BookVerse stands behind every purchase. You may return an item if:</p>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li><strong>Wrong Item:</strong> You received a different book than ordered</li>
								<li><strong>Condition Mismatch:</strong> Item condition doesn&apos;t match the listing description</li>
								<li><strong>Damaged in Transit:</strong> Book was damaged during shipping</li>
								<li><strong>Defective:</strong> Pages missing, printing errors, etc.</li>
							</ul>
							<div className='bg-amber-50 border border-amber-200 rounded-lg p-4 mt-4'>
								<p className='text-amber-800 text-sm'>
									<strong>Note:</strong> Because books are pre-owned, minor wear consistent with the listed condition is not grounds for return.
								</p>
							</div>
						</div>
					</section>

					{/* Return Window */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<Clock className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>Return Window</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li><strong>7 days</strong> from delivery to request a return</li>
								<li><strong>14 days</strong> to ship the item back after approval</li>
								<li><strong>3-5 business days</strong> for refund processing after we receive the return</li>
							</ul>
						</div>
					</section>

					{/* How to Return */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<AlertCircle className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>How to Request a Return</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<ol className='list-decimal list-inside space-y-3 ml-4'>
								<li>Go to <a href='/home/my-account' className='text-burgundy hover:underline'>My Account → Orders</a></li>
								<li>Find the order and click &quot;Request Return&quot;</li>
								<li>Select the reason and upload photos if applicable</li>
								<li>Wait for seller/admin approval (usually within 24-48 hours)</li>
								<li>Ship the item back using the provided instructions</li>
								<li>Receive your refund once return is confirmed</li>
							</ol>
						</div>
					</section>

					{/* Refund Methods */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<CheckCircle className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>Refund Methods</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<p>Refunds are processed to your original payment method:</p>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li><strong>Card Payments:</strong> 5-10 business days to appear on statement</li>
								<li><strong>Bank Transfer:</strong> 3-5 business days</li>
								<li><strong>BookVerse Credit:</strong> Instant (can be used for future purchases)</li>
							</ul>
							<p className='text-sm text-stone mt-4'>
								Shipping costs are refunded only if the return is due to seller error or damaged goods.
							</p>
						</div>
					</section>

					{/* Non-Returnable */}
					<section className='bg-error/5 rounded-lg p-6 border border-error/20'>
						<h2 className='text-lg font-semibold text-error mb-3'>Non-Returnable Items</h2>
						<ul className='list-disc list-inside space-y-2 text-error/80'>
							<li>Items marked as &quot;Final Sale&quot; or &quot;No Returns&quot;</li>
							<li>Items with buyer-caused damage</li>
							<li>Returns requested after the 7-day window</li>
						</ul>
					</section>

					{/* Contact */}
					<section className='bg-cream rounded-lg p-6 border border-burgundy/20'>
						<h2 className='text-lg font-semibold text-charcoal mb-2'>Need Help?</h2>
						<p className='text-walnut'>
							For return assistance, contact us at{' '}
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
