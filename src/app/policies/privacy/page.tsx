import { Metadata } from 'next'
import { Shield, Eye, Lock, Database, UserX, Mail } from 'lucide-react'

export const metadata: Metadata = {
	title: 'Privacy Policy | BookVerse',
	description: 'How BookVerse collects, uses, and protects your personal information.',
}

export default function PrivacyPolicyPage() {
	return (
		<div className='min-h-screen bg-linen'>
			<div className='max-w-4xl mx-auto px-4 py-12'>
				<h1 className='text-3xl font-bold text-charcoal mb-2'>Privacy Policy</h1>
				<p className='text-stone mb-8'>Effective: January 1, 2026</p>
				
				<div className='space-y-8'>
					{/* Overview */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<Shield className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>Our Commitment</h2>
						</div>
						<div className='text-walnut'>
							<p>
								BookVerse is committed to protecting your privacy. This policy explains how we collect, 
								use, and safeguard your personal information when you use our platform.
							</p>
						</div>
					</section>

					{/* Information We Collect */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<Eye className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>Information We Collect</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<h3 className='font-medium text-charcoal'>Information You Provide:</h3>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li>Account information (name, email, password)</li>
								<li>Profile information (display name, avatar, bio)</li>
								<li>Shipping addresses and phone numbers</li>
								<li>Payment information (processed securely by Stripe)</li>
								<li>Communications with sellers or support</li>
							</ul>
							
							<h3 className='font-medium text-charcoal mt-4'>Information Collected Automatically:</h3>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li>Device information (browser type, IP address)</li>
								<li>Usage data (pages visited, search queries)</li>
								<li>Cookies and similar technologies</li>
							</ul>
						</div>
					</section>

					{/* How We Use Information */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<Database className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>How We Use Your Information</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li><strong>Provide Services:</strong> Process orders, facilitate payments, enable communication</li>
								<li><strong>Improve Experience:</strong> Personalize recommendations, improve our platform</li>
								<li><strong>Communication:</strong> Send order updates, respond to inquiries, notify of changes</li>
								<li><strong>Security:</strong> Prevent fraud, enforce our terms, protect users</li>
								<li><strong>Legal Compliance:</strong> Comply with applicable laws and regulations</li>
							</ul>
						</div>
					</section>

					{/* Information Sharing */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<Lock className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>Information Sharing</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<p><strong>We do NOT sell your personal information.</strong></p>
							<p className='mt-2'>We may share information with:</p>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li><strong>Sellers:</strong> Shipping address and name to fulfill orders</li>
								<li><strong>Service Providers:</strong> Payment processors (Stripe), email services, hosting</li>
								<li><strong>Legal Requirements:</strong> When required by law or to protect rights</li>
							</ul>
						</div>
					</section>

					{/* Your Rights */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<UserX className='w-6 h-6 text-burgundy' />
							<h2 className='text-xl font-semibold text-charcoal'>Your Rights</h2>
						</div>
						<div className='space-y-4 text-walnut'>
							<p>You have the right to:</p>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li><strong>Access:</strong> Request a copy of your personal data</li>
								<li><strong>Correct:</strong> Update inaccurate information</li>
								<li><strong>Delete:</strong> Request deletion of your account and data</li>
								<li><strong>Object:</strong> Opt out of marketing communications</li>
								<li><strong>Export:</strong> Receive your data in a portable format</li>
							</ul>
							<p className='text-sm text-stone mt-4'>
								To exercise these rights, contact us at privacy@bookverse.com or visit your account settings.
							</p>
						</div>
					</section>

					{/* Data Security */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<h2 className='text-xl font-semibold text-charcoal mb-4'>Data Security</h2>
						<div className='space-y-4 text-walnut'>
							<p>We protect your information through:</p>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li>SSL/TLS encryption for all data transmission</li>
								<li>Secure password hashing (bcrypt)</li>
								<li>Regular security audits and monitoring</li>
								<li>Limited employee access to personal data</li>
								<li>PCI-DSS compliant payment processing</li>
							</ul>
						</div>
					</section>

					{/* Cookies */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<h2 className='text-xl font-semibold text-charcoal mb-4'>Cookies</h2>
						<div className='space-y-4 text-walnut'>
							<p>We use cookies for:</p>
							<ul className='list-disc list-inside space-y-2 ml-4'>
								<li><strong>Essential:</strong> Authentication, security, cart functionality</li>
								<li><strong>Analytics:</strong> Understanding how users interact with our platform</li>
								<li><strong>Preferences:</strong> Remembering your settings and choices</li>
							</ul>
							<p className='text-sm text-stone mt-4'>
								You can manage cookie preferences in your browser settings.
							</p>
						</div>
					</section>

					{/* Changes */}
					<section className='bg-cream rounded-lg p-6 border border-burgundy/20'>
						<h2 className='text-lg font-semibold text-charcoal mb-2'>Policy Updates</h2>
						<p className='text-walnut'>
							We may update this policy periodically. We will notify you of significant changes 
							via email or a prominent notice on our platform.
						</p>
					</section>

					{/* Contact */}
					<section className='bg-white rounded-lg p-6 shadow-literary'>
						<div className='flex items-center gap-3 mb-4'>
							<Mail className='w-6 h-6 text-burgundy' />
							<h2 className='text-lg font-semibold text-charcoal'>Contact Us</h2>
						</div>
						<p className='text-walnut'>
							For privacy-related questions, contact our Data Protection Officer at{' '}
							<a href='mailto:privacy@bookverse.com' className='text-burgundy hover:underline'>
								privacy@bookverse.com
							</a>
						</p>
					</section>
				</div>

				<p className='text-sm text-stone mt-8'>Last updated: January 2026</p>
			</div>
		</div>
	)
}
