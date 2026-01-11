import { AxiosError } from 'axios'
import { clsx, type ClassValue } from 'clsx'
import { toast } from 'react-toastify'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
	return twMerge(clsx(inputs))
}

export function handleAxiosError(error: any) {
	if (!error || typeof error !== 'object') {
		toast.error('An unexpected error occurred.')
		return
	}

	const axiosError = error as AxiosError

	if (!axiosError.response) {
		toast.error('Unable to connect to the server. Please try again later.')
	} else {
		const message =
			(axiosError.response.data as any)?.message ||
			axiosError.message ||
			'An unexpected error occurred. Please try again.'
		toast.error(message)
	}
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
