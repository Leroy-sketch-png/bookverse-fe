import { Metadata } from 'next'
import { FileText, Scale, AlertTriangle, UserCheck } from 'lucide-react'

export const metadata: Metadata = {
	title: 'Terms of Service | BookVerse',
	description: 'BookVerse terms of service, user agreement, and marketplace rules.',
}

export default function TermsOfServicePage() {
	return (
		<div className='min-h-screen bg-linen'>
			<div className='max-w-4xl mx-auto px-4 py-12'>
				<h1 className='text-3xl font-bold text-charcoal mb-2'>Terms of Service</h1>
				<p className='text-stone mb-8'>Effective: January 1, 2026</p>
				
				<div className='space-y-8'>
					{/* Agreement */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<FileText className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>1. Agreement to Terms</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<p>
								By accessing or using BookVerse (&quot;the Platform&quot;), you agree to be bound by these Terms of Service. 
								If you do not agree to these terms, please do not use our services.
							</p>
							<p>
								BookVerse is a marketplace that connects book buyers and sellers. We provide the platform; 
								individual sellers are responsible for their listings and fulfillment.
							</p>
						</div>
					</section>

					{/* User Accounts */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<UserCheck className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>2. User Accounts</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<p>To use certain features, you must create an account. You agree to:</p>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li>Provide accurate, current, and complete information</li>
								<li>Maintain the security of your password</li>
								<li>Be responsible for all activities under your account</li>
								<li>Notify us immediately of any unauthorized use</li>
								<li>Be at least 18 years old or have parental consent</li>
							</ul>
						</div>
					</section>

					{/* Marketplace Rules */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<Scale className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>3. Marketplace Rules</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<h3 className='font-medium text-charcoal'>For Buyers:</h3>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li>Complete purchases you commit to</li>
								<li>Provide accurate shipping information</li>
								<li>Report issues within the specified timeframes</li>
								<li>Leave honest, constructive reviews</li>
							</ul>
							
							<h3 className='font-medium text-charcoal mt-4'>For Sellers:</h3>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li>Accurately describe book condition and details</li>
								<li>Ship orders within the promised timeframe</li>
								<li>Respond to buyer inquiries promptly</li>
								<li>Honor your return and refund policies</li>
								<li>Only list books you legally own and can sell</li>
							</ul>
						</div>
					</section>

					{/* Prohibited Content */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<AlertTriangle className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>4. Prohibited Content</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<p>You may not list or promote:</p>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li>Counterfeit or pirated books</li>
								<li>Stolen property</li>
								<li>Content that violates intellectual property rights</li>
								<li>Illegal, harmful, or offensive materials</li>
								<li>Items other than books and book-related merchandise</li>
							</ul>
							<p className='text-sm text-stone mt-4'>
								Violation may result in account suspension or termination.
							</p>
						</div>
					</section>

					{/* Fees */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<h2 className='text-xl font-semibold text-charcoal mb-4'>5. Fees & Payments</h2>
						<div className='space-y-4 text-walnut'>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li><strong>Buyer Fees:</strong> None. Buyers pay only the listed price plus shipping.</li>
								<li><strong>Seller Fees:</strong> A small commission is deducted from each sale (see Seller Dashboard for current rates).</li>
								<li><strong>Payment Processing:</strong> Handled by Stripe. Standard processing fees apply.</li>
							</ul>
						</div>
					</section>

					{/* Liability */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<h2 className='text-xl font-semibold text-charcoal mb-4'>6. Limitation of Liability</h2>
						<div className='space-y-4 text-walnut'>
							<p>
								BookVerse is a platform connecting buyers and sellers. We are not responsible for:
							</p>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li>The quality, accuracy, or legality of listings</li>
								<li>Seller fulfillment or shipping delays</li>
								<li>Disputes between users (though we provide mediation)</li>
								<li>Technical issues beyond our reasonable control</li>
							</ul>
							<p className='text-sm text-stone mt-4'>
								Our total liability is limited to the amount you paid for the transaction in question.
							</p>
						</div>
					</section>

					{/* Termination */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<h2 className='text-xl font-semibold text-charcoal mb-4'>7. Termination</h2>
						<div className='space-y-4 text-walnut'>
							<p>
								We may suspend or terminate your account for violation of these terms, 
								fraudulent activity, or any behavior that harms the community.
							</p>
							<p>
								You may close your account at any time from your account settings. 
								Outstanding transactions must be completed before closure.
							</p>
						</div>
					</section>

					{/* Changes */}
					<section className='bg-cream rounded-lg p-6 border border-burgundy/20'>
						<h2 className='text-lg font-semibold text-charcoal mb-2'>Changes to Terms</h2>
						<p className='text-walnut'>
							We may update these terms from time to time. Continued use of BookVerse after changes 
							constitutes acceptance. We will notify users of significant changes via email.
						</p>
					</section>

					{/* Contact */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<h2 className='text-lg font-semibold text-charcoal mb-2'>Questions?</h2>
						<p className='text-walnut'>
							For questions about these terms, contact us at{' '}
							<a href='mailto:legal@bookverse.com' className='text-burgundy hover:underline'>
								legal@bookverse.com
							</a>
						</p>
					</section>
				</div>

				<p className='text-sm text-stone mt-8'>Last updated: January 2026</p>
			</div>
		</div>
	)
}
