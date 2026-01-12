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

export function handleAxiosError(error: any) {
	if (!error || typeof error !== 'object') {
		toast.error('An unexpected error occurred.')
		return
	}

	const axiosError = error as AxiosError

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
	const backendMessage = (axiosError.response.data as any)?.message
	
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
		// Simple base64 encoding - NOT encryption
		const jsonString = JSON.stringify(payload)
		return Buffer.from(jsonString, 'utf8').toString('base64url')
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
		const jsonString = Buffer.from(token, 'base64url').toString('utf8')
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
