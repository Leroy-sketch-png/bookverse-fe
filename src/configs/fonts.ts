import { Merriweather, Inter } from 'next/font/google'

/**
 * Bookverse Typography System
 *
 * Philosophy: Literary Precision
 * - Serif (Merriweather): Headings, literary content
 * - Sans (Inter): Body text, UI elements
 */

const serif = Merriweather({
	subsets: ['latin', 'vietnamese'],
	weight: ['300', '400', '700', '900'],
	display: 'swap',
	variable: '--font-serif',
})

const sans = Inter({
	subsets: ['latin', 'vietnamese'],
	weight: ['300', '400', '500', '600', '700'],
	display: 'swap',
	variable: '--font-sans',
})

const fonts = { serif, sans }

export default fonts
