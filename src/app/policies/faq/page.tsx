import { Metadata } from 'next'
import { HelpCircle, ShoppingCart, Truck, CreditCard, MessageSquare, RotateCcw, Shield, User } from 'lucide-react'

export const metadata: Metadata = {
	title: 'Help & FAQ | BookVerse',
	description: 'Find answers to frequently asked questions about BookVerse.',
}

/**
 * P5 #180: Created Help/FAQ page as entry point for confused users.
 * Previously there was no clear Help access in navigation.
 */

interface FAQItem {
	question: string
	answer: string
}

interface FAQSection {
	title: string
	icon: React.ReactNode
	items: FAQItem[]
}

const faqSections: FAQSection[] = [
	{
		title: 'Getting Started',
		icon: <User className='w-6 h-6 text-burgundy' />,
		items: [
			{
				question: 'How do I create an account?',
				answer: 'Click "Sign Up" in the top right corner. You can register with your email or sign in with Google for quick access.',
			},
			{
				question: 'Do I need an account to browse books?',
				answer: 'No! You can browse our entire catalog without an account. However, you\'ll need to sign in to add items to your cart, save favorites, or make purchases.',
			},
			{
				question: 'How do I become a seller?',
				answer: 'Go to your account and click "Become a Seller". You\'ll need to provide some basic information about yourself. Once approved, you can start listing books immediately.',
			},
		],
	},
	{
		title: 'Buying Books',
		icon: <ShoppingCart className='w-6 h-6 text-burgundy' />,
		items: [
			{
				question: 'How do I purchase a book?',
				answer: 'Find the book you want, click "Add to Cart", then proceed to checkout. You\'ll enter your shipping address and payment information to complete the purchase.',
			},
			{
				// P5 #166: Clarify Books vs Listings conceptual difference
				question: 'Why do I see multiple prices for the same book?',
				answer: 'BookVerse is a marketplace where multiple sellers offer the same title. Each "listing" is a specific copy from a specific seller at their price and condition. Think of it like a book fair: many vendors might have the same book, but at different prices and conditions. The book page shows all available listings so you can compare and choose.',
			},
			{
				question: 'What do the condition ratings mean?',
				answer: 'NEW = Unopened/pristine. LIKE NEW = Read once, no marks. VERY GOOD = Minor wear, no damage. GOOD = Some wear, may have marks. ACCEPTABLE = Significant wear but readable.',
			},
			{
				question: 'Can I save books for later?',
				answer: 'Yes! Click the heart icon on any book to add it to your Wishlist. You can find your saved books in My Account → Wishlist.',
			},
		],
	},
	{
		title: 'Shipping & Delivery',
		icon: <Truck className='w-6 h-6 text-burgundy' />,
		items: [
			{
				question: 'How long does shipping take?',
				answer: 'Standard shipping takes 3-7 business days. Same-city deliveries are usually 1-2 days. Express shipping (1-3 days) is available from some sellers.',
			},
			{
				question: 'How do I track my order?',
				answer: 'Go to My Account → Orders to see all your orders and their current status. Once shipped, you\'ll see tracking information there.',
			},
			{
				question: 'What if my book arrives damaged?',
				answer: 'Report damaged items within 24 hours of delivery. Take photos and submit a report from your order details page. We\'ll help resolve the issue.',
			},
		],
	},
	{
		title: 'Payments',
		icon: <CreditCard className='w-6 h-6 text-burgundy' />,
		items: [
			{
				question: 'What payment methods are accepted?',
				answer: 'We accept all major credit/debit cards (Visa, Mastercard, JCB) through our secure payment partner Stripe.',
			},
			{
				question: 'Is my payment information secure?',
				answer: 'Absolutely. We use Stripe for payment processing — your card details never touch our servers. All transactions are encrypted and PCI-compliant.',
			},
			{
				question: 'Can I use promo codes?',
				answer: 'Yes! Enter your promo code in the cart before checkout. The discount will be applied to your order total.',
			},
		],
	},
	{
		title: 'Returns & Refunds',
		icon: <RotateCcw className='w-6 h-6 text-burgundy' />,
		items: [
			{
				question: 'What is the return policy?',
				answer: 'You can request a return within 7 days of delivery if the item is significantly not as described. See our Returns Policy for full details.',
			},
			{
				question: 'How do I request a refund?',
				answer: 'Go to My Account → Orders, find the order, and click "Request Return". Provide photos and details about the issue. Refunds are processed within 5-7 business days.',
			},
			{
				question: 'Can I cancel an order?',
				answer: 'You can cancel an order before it ships. Go to your order details and click "Cancel Order". Once shipped, you\'ll need to wait for delivery and request a return.',
			},
		],
	},
	{
		title: 'Communication',
		icon: <MessageSquare className='w-6 h-6 text-burgundy' />,
		items: [
			{
				question: 'How do I contact a seller?',
				answer: 'On any listing, click "Message Seller" to start a conversation. You can ask questions about the book, negotiate, or discuss shipping options.',
			},
			{
				question: 'How will I know if someone messages me?',
				answer: 'You\'ll see a notification badge on the Messages icon in the header. We also send email notifications for new messages.',
			},
		],
	},
	{
		title: 'Safety & Trust',
		icon: <Shield className='w-6 h-6 text-burgundy' />,
		items: [
			{
				question: 'How do I report a problem?',
				answer: 'Use the "Report" button on any listing or user profile. Our moderation team reviews all reports within 24 hours.',
			},
			{
				question: 'How do you verify sellers?',
				answer: 'All sellers go through identity verification. PRO Sellers undergo additional checks and provide business documentation.',
			},
		],
	},
]

export default function FAQPage() {
	return (
		<div className='min-h-screen bg-linen'>
			<div className='max-w-4xl mx-auto px-4 py-12'>
				{/* Header */}
				<div className='text-center mb-12'>
					<div className='w-16 h-16 rounded-full bg-burgundy/10 flex items-center justify-center mx-auto mb-4'>
						<HelpCircle className='w-8 h-8 text-burgundy' />
					</div>
					<h1 className='text-3xl font-bold text-charcoal mb-2'>Help & FAQ</h1>
					<p className='text-walnut'>Find answers to common questions about BookVerse</p>
				</div>

				{/* FAQ Sections */}
				<div className='space-y-8'>
					{faqSections.map((section) => (
						<section key={section.title} className='bg-white rounded-lg p-6 shadow-literary'>
							<div className='flex items-center gap-3 mb-6'>
								{section.icon}
								<h2 className='text-xl font-semibold text-charcoal'>{section.title}</h2>
							</div>
							<div className='space-y-6'>
								{section.items.map((item, index) => (
									<div key={index} className='border-b border-linen last:border-b-0 pb-4 last:pb-0'>
										<h3 className='font-medium text-charcoal mb-2'>{item.question}</h3>
										<p className='text-walnut text-sm leading-relaxed'>{item.answer}</p>
									</div>
								))}
							</div>
						</section>
					))}
				</div>

				{/* Contact CTA */}
				<section className='bg-cream rounded-lg p-6 border border-burgundy/20 mt-8'>
					<h2 className='text-lg font-semibold text-charcoal mb-2'>Still need help?</h2>
					<p className='text-walnut mb-4'>
						Can&apos;t find what you&apos;re looking for? Our support team is here to help.
					</p>
					<a 
						href='mailto:support@bookverse.com' 
						className='inline-flex items-center gap-2 px-4 py-2 bg-burgundy text-white rounded-lg hover:bg-burgundy/90 transition-colors'
					>
						<MessageSquare className='w-4 h-4' />
						Contact Support
					</a>
				</section>

				<p className='text-sm text-stone mt-8 text-center'>Last updated: January 2026</p>
			</div>
		</div>
	)
}
