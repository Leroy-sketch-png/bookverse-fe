import { Metadata } from 'next'
import { HelpCircle, ShoppingCart, Truck, CreditCard, MessageSquare, RotateCcw, Shield, User } from 'lucide-react'
import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from '@/components/ui/accordion'

export const metadata: Metadata = {
	title: 'Help & FAQ | BookVerse',
	description: 'Find answers to frequently asked questions about BookVerse.',
}

/**
 * POKE #7 FIX: Converted FAQ from wall-of-text to accordion sections.
 * Users can now quickly scan and expand only what they need.
 */

interface FAQItem {
	question: string
	answer: string
}

interface FAQSection {
	id: string
	title: string
	icon: React.ReactNode
	items: FAQItem[]
}

const faqSections: FAQSection[] = [
	{
		id: 'getting-started',
		title: 'Getting Started',
		icon: <User className='w-5 h-5 text-burgundy' />,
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
		id: 'buying',
		title: 'Buying Books',
		icon: <ShoppingCart className='w-5 h-5 text-burgundy' />,
		items: [
			{
				question: 'How do I purchase a book?',
				answer: 'Find the book you want, click "Add to Cart", then proceed to checkout. You\'ll enter your shipping address and payment information to complete the purchase.',
			},
			{
				question: 'Why do I see multiple prices for the same book?',
				answer: 'BookVerse is a marketplace where multiple sellers offer the same title. Each "listing" is a specific copy from a specific seller at their price and condition. Think of it like a book fair: many vendors might have the same book, but at different prices and conditions.',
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
		id: 'shipping',
		title: 'Shipping & Delivery',
		icon: <Truck className='w-5 h-5 text-burgundy' />,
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
		id: 'payments',
		title: 'Payments',
		icon: <CreditCard className='w-5 h-5 text-burgundy' />,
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
		id: 'returns',
		title: 'Returns & Refunds',
		icon: <RotateCcw className='w-5 h-5 text-burgundy' />,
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
		id: 'communication',
		title: 'Communication',
		icon: <MessageSquare className='w-5 h-5 text-burgundy' />,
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
		id: 'safety',
		title: 'Safety & Trust',
		icon: <Shield className='w-5 h-5 text-burgundy' />,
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
				<div className='text-center mb-10'>
					<div className='w-16 h-16 rounded-full bg-burgundy/10 flex items-center justify-center mx-auto mb-4'>
						<HelpCircle className='w-8 h-8 text-burgundy' />
					</div>
					<h1 className='text-3xl font-bold text-charcoal mb-2'>Help & FAQ</h1>
					<p className='text-walnut max-w-md mx-auto'>
						Find answers to common questions about BookVerse
					</p>
				</div>

				{/* Quick Jump Categories */}
				<nav className='flex flex-wrap gap-2 justify-center mb-10'>
					{faqSections.map((section) => (
						<a
							key={section.id}
							href={`#${section.id}`}
							className='inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full text-sm font-medium text-walnut hover:text-burgundy hover:bg-burgundy/5 transition-colors border border-linen hover:border-burgundy/20'
						>
							{section.icon}
							{section.title}
						</a>
					))}
				</nav>

				{/* FAQ Sections with Accordions */}
				<div className='space-y-8'>
					{faqSections.map((section) => (
						<section 
							key={section.id} 
							id={section.id}
							className='bg-white rounded-lg shadow-literary scroll-mt-24'
						>
							{/* Section Header */}
							<div className='flex items-center gap-3 p-6 border-b border-linen'>
								<div className='w-10 h-10 rounded-full bg-burgundy/10 flex items-center justify-center'>
									{section.icon}
								</div>
								<h2 className='text-xl font-semibold text-charcoal'>{section.title}</h2>
							</div>

							{/* Accordion Questions */}
							<Accordion type='single' collapsible className='px-6'>
								{section.items.map((item, index) => (
									<AccordionItem 
										key={index} 
										value={`${section.id}-${index}`}
										className='border-linen'
									>
										<AccordionTrigger className='text-left text-charcoal hover:text-burgundy py-4'>
											{item.question}
										</AccordionTrigger>
										<AccordionContent className='text-walnut leading-relaxed pb-4'>
											{item.answer}
										</AccordionContent>
									</AccordionItem>
								))}
							</Accordion>
						</section>
					))}
				</div>

				{/* Contact CTA */}
				<section className='bg-gradient-to-br from-burgundy to-burgundy/90 rounded-lg p-8 mt-10 text-center'>
					<h2 className='text-xl font-semibold text-white mb-2'>Still need help?</h2>
					<p className='text-white/80 mb-6 max-w-md mx-auto'>
						Can&apos;t find what you&apos;re looking for? Our support team is here to help.
					</p>
					<a 
						href='mailto:support@bookverse.com' 
						className='inline-flex items-center gap-2 px-6 py-3 bg-white text-burgundy rounded-lg font-medium hover:bg-white/90 transition-colors shadow-lg'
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
