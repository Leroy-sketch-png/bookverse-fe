import { Libre_Baskerville, Source_Sans_3 } from 'next/font/google'

/**
 * Bookverse Typography System
 * 
 * Philosophy: Literary Precision
 * - Serif (Libre Baskerville): Headings, display text, literary emphasis
 * - Sans (Source Sans 3): Body text, UI elements, functional copy
 */

const serif = Libre_Baskerville({
	subsets: ['latin'],
	weight: ['400', '700'],
	display: 'swap',
	variable: '--font-serif',
})

const sans = Source_Sans_3({
	subsets: ['latin', 'vietnamese'],
	weight: ['300', '400', '500', '600', '700'],
	display: 'swap',
	variable: '--font-sans',
})

const fonts = { serif, sans }

export default fonts
