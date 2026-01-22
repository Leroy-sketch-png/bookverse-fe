import { AxiosError } from 'axios'
import { clsx, type ClassValue } from 'clsx'
import { toast } from 'react-toastify'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs))
}

/**
 * P2 Fix: User-friendly error message mapping
 * 
 * Maps technical backend messages to user-friendly alternatives.
 * The backend ErrorCode.java already has decent messages, but some
 * are too technical or could be clearer.
 */
const USER_FRIENDLY_ERROR_MESSAGES: Record<string, string> = {
	// Auth & Security
	'Unauthenticated': 'Please log in to continue.',
	'Invalid subject in JWT': 'Your session is invalid. Please log in again.',
	'Email not verified': 'Please verify your email before logging in.',
	'User not found': 'Unable to find your account. Please try logging out and back in.',
	'Profile not found': 'Your profile is not set up yet. Please complete your profile.',
	
	// Cart & Orders
	'Cart is empty': 'Your cart is empty. Add some books to continue!',
	'Insufficient stock': 'Sorry, some items are no longer available in the requested quantity.',
	'Not enough listing quantity': 'The seller doesn\'t have enough stock for your order.',
	
	// Checkout
	'Checkout session not found': 'Your checkout session expired. Please try again from your cart.',
	'Checkout session has expired': 'Your checkout session expired. Please start again from your cart.',
	
	// Reviews
	'You have already reviewed this order item': 'You\'ve already left a review for this item.',
	'You must purchase this item before reviewing': 'You can only review items you\'ve purchased.',
	
	// Vouchers
	'Voucher not found or invalid': 'This promo code is invalid or has expired.',
	'Order value does not meet the minimum requirement': 'Your order doesn\'t meet the minimum value for this promo code.',
	
	// Generic server errors
	'Uncategorized error': 'Something went wrong. Please try again.',
	'Internal Server Error': 'Something went wrong on our end. Please try again later.',
}

/**
 * HTTP status code to user-friendly fallback messages
 */
const STATUS_FALLBACK_MESSAGES: Record<number, string> = {
	400: 'The request could not be processed. Please check your input.',
	401: 'Please log in to continue.',
	403: 'You don\'t have permission to do this.',
	404: 'The requested resource was not found.',
	409: 'This action conflicts with existing data.',
	422: 'The provided data is invalid.',
	429: 'Too many requests. Please slow down.',
	500: 'Something went wrong. Please try again later.',
	502: 'Service temporarily unavailable. Please try again.',
	503: 'Service temporarily unavailable. Please try again.',
	504: 'Request timed out. Please try again.',
}

export function handleAxiosError(error: unknown) {
	if (!error || typeof error !== 'object') {
		toast.error('An unexpected error occurred.')
		return
	}

	const axiosError = error as AxiosError<{ message?: string }>

	if (!axiosError.response) {
		// Network error or timeout
		if (axiosError.code === 'ECONNABORTED') {
			toast.error('Request timed out. Please check your connection.')
		} else if (axiosError.message?.includes('Network Error')) {
			toast.error('Unable to connect. Please check your internet connection.')
		} else {
			toast.error('Unable to connect to the server. Please try again later.')
		}
		return
	}

	const status = axiosError.response.status
	const backendMessage = axiosError.response.data?.message
	
	// Check if we have a user-friendly mapping for this message
	const mappedMessage = backendMessage && USER_FRIENDLY_ERROR_MESSAGES[backendMessage]
	
	// Use priority: mapped message > backend message > status fallback > generic
	const message = mappedMessage 
		|| backendMessage 
		|| STATUS_FALLBACK_MESSAGES[status] 
		|| 'An unexpected error occurred. Please try again.'
	
	toast.error(message)
}

/**
 * P0 Security Fix #1: Replaced AES encryption with simple base64 encoding.
 * 
 * IMPORTANT: This is NOT encryption - it's just data encoding for URL-safe transmission.
 * 
 * Previous implementation used AES-256-CBC with NEXT_PUBLIC_SECRET_KEY, but that key
 * was exposed in client-side JavaScript, making the "encryption" meaningless.
 * 
 * The actual security for verification flows is handled server-side:
 * - OTP validation happens on the backend
 * - Email verification status is stored in the User entity
 * - Success pages are cosmetic UI - they don't grant any access
 * 
 * This encoding is just for passing non-sensitive data between pages.
 * NEVER use this for secrets or sensitive data.
 */
export const encryptPayload = (payload: Record<string, any>): string => {
	try {
		// Simple base64url encoding - NOT encryption
		// Uses btoa() for browser compatibility (Buffer is Node.js only)
		const jsonString = JSON.stringify(payload)
		// btoa produces base64, convert to base64url (replace + with -, / with _, remove =)
		const base64 = btoa(jsonString)
		return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
	} catch {
		return ''
	}
}

/**
 * Decode a base64url-encoded payload.
 * Returns null if decoding fails or data is invalid.
 */
export function decryptPayload(token: string): Record<string, any> | null {
	try {
		if (!token || token.trim() === '') return null
		// Convert base64url back to base64 (replace - with +, _ with /)
		const base64 = token.replace(/-/g, '+').replace(/_/g, '/')
		// Add padding if needed
		const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4)
		const jsonString = atob(padded)
		const parsed = JSON.parse(jsonString)
		// Basic validation - must be an object
		if (typeof parsed !== 'object' || parsed === null) return null
		return parsed
	} catch {
		return null
	}
}

export const decodeJWT = (token: string) => {
	try {
		const payload = JSON.parse(atob(token.split('.')[1]))
		return payload
	} catch {
		return { exp: 0 }
	}
}

/**
 * Format a number as Vietnamese Dong (VND) currency.
 * Bookverse is a Vietnamese marketplace - all prices are in VND.
 * 
 * @param price - The price value to format
 * @param options - Optional formatting options
 * @returns Formatted currency string (e.g., "₫1,234,567" or "1.234.567 ₫")
 */
export const formatCurrency = (
	price: number | null | undefined,
	options?: {
		/** Show full format with "VND" instead of "₫" symbol */
		showFullCurrency?: boolean
		/** Return "Free" for zero values instead of "₫0" */
		showFreeForZero?: boolean
	}
): string => {
	if (price == null || isNaN(price)) return '—'
	
	if (options?.showFreeForZero && price === 0) return 'Free'
	
	// Vietnamese Dong - no decimal places (smallest unit is 1 VND)
	return new Intl.NumberFormat('vi-VN', {
		style: 'currency',
		currency: 'VND',
		currencyDisplay: options?.showFullCurrency ? 'code' : 'symbol',
		maximumFractionDigits: 0,
	}).format(price)
}

/**
 * Centralized date formatting utilities.
 * Consistent formatting across the entire application.
 * Uses browser's locale by default for optimal UX.
 */

export type DateFormatStyle = 'short' | 'medium' | 'long' | 'full' | 'relative' | 'datetime' | 'time'

/**
 * Format a date/time value consistently across the app.
 * 
 * @param date - Date string, Date object, or timestamp
 * @param style - Formatting style:
 *   - 'short': "Jan 15" or "Jan 15, 2024" (if not current year)
 *   - 'medium': "January 15, 2024"
 *   - 'long': "January 15, 2024, 2:30 PM"
 *   - 'full': "Monday, January 15, 2024"
 *   - 'relative': "2 hours ago", "Yesterday", "Jan 15"
 *   - 'datetime': "Jan 15, 2024 at 2:30 PM"
 *   - 'time': "2:30 PM"
 * @returns Formatted date string, or '—' if invalid
 */
export const formatDate = (
	date: string | Date | number | null | undefined,
	style: DateFormatStyle = 'medium'
): string => {
	if (!date) return '—'
	
	const d = date instanceof Date ? date : new Date(date)
	if (isNaN(d.getTime())) return '—'
	
	const now = new Date()
	const isCurrentYear = d.getFullYear() === now.getFullYear()
	
	switch (style) {
		case 'short':
			return d.toLocaleDateString(undefined, {
				month: 'short',
				day: 'numeric',
				...(isCurrentYear ? {} : { year: 'numeric' }),
			})
		
		case 'medium':
			return d.toLocaleDateString(undefined, {
				year: 'numeric',
				month: 'long',
				day: 'numeric',
			})
		
		case 'long':
			return d.toLocaleDateString(undefined, {
				year: 'numeric',
				month: 'long',
				day: 'numeric',
				hour: '2-digit',
				minute: '2-digit',
			})
		
		case 'full':
			return d.toLocaleDateString(undefined, {
				weekday: 'long',
				year: 'numeric',
				month: 'long',
				day: 'numeric',
			})
		
		case 'relative':
			return formatRelativeDate(d)
		
		case 'datetime':
			return d.toLocaleDateString(undefined, {
				month: 'short',
				day: 'numeric',
				year: 'numeric',
			}) + ' at ' + d.toLocaleTimeString(undefined, {
				hour: '2-digit',
				minute: '2-digit',
			})
		
		case 'time':
			return d.toLocaleTimeString(undefined, {
				hour: '2-digit',
				minute: '2-digit',
			})
		
		default:
			return d.toLocaleDateString()
	}
}

/**
 * Format a date as relative time (e.g., "2 hours ago", "Yesterday").
 * Falls back to short date format for older dates.
 */
function formatRelativeDate(date: Date): string {
	const now = new Date()
	const diffMs = now.getTime() - date.getTime()
	const diffSecs = Math.floor(diffMs / 1000)
	const diffMins = Math.floor(diffSecs / 60)
	const diffHours = Math.floor(diffMins / 60)
	const diffDays = Math.floor(diffHours / 24)
	
	if (diffSecs < 60) return 'Just now'
	if (diffMins < 60) return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`
	if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`
	if (diffDays === 1) return 'Yesterday'
	if (diffDays < 7) return `${diffDays} days ago`
	
	// For older dates, use short format
	return formatDate(date, 'short')
}

/**
 * Format a date range (e.g., "Jan 15 - Jan 20, 2024").
 */
export const formatDateRange = (
	startDate: string | Date | null | undefined,
	endDate: string | Date | null | undefined
): string => {
	if (!startDate || !endDate) return '—'
	
	const start = startDate instanceof Date ? startDate : new Date(startDate)
	const end = endDate instanceof Date ? endDate : new Date(endDate)
	
	if (isNaN(start.getTime()) || isNaN(end.getTime())) return '—'
	
	const sameYear = start.getFullYear() === end.getFullYear()
	const sameMonth = sameYear && start.getMonth() === end.getMonth()
	
	if (sameMonth) {
		return `${start.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString(undefined, { day: 'numeric', year: 'numeric' })}`
	}
	
	if (sameYear) {
		return `${start.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}`
	}
	
	return `${formatDate(start, 'short')} - ${formatDate(end, 'short')}`
}
