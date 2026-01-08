import app from '@/configs/app'
import { AxiosError } from 'axios'
import { clsx, type ClassValue } from 'clsx'
import crypto from 'crypto'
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

export const encryptPayload = (payload: Record<string, any>): string => {
	const iv = crypto.randomBytes(app.IV_LENGTH)
	const key = crypto.createHash('sha256').update(app.SECRET_KEY).digest()
	const cipher = crypto.createCipheriv('aes-256-cbc', key, iv)
	let encrypted = cipher.update(JSON.stringify(payload), 'utf8', 'base64')
	encrypted += cipher.final('base64')
	return iv.toString('base64') + ':' + encrypted
}

export function decryptPayload(token: string): Record<string, any> | null {
	try {
		const [ivB64, encryptedData] = token.split(':')
		if (!ivB64 || !encryptedData) return null
		const iv = Buffer.from(ivB64, 'base64')
		const key = crypto.createHash('sha256').update(app.SECRET_KEY).digest()
		const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv)
		let decrypted = decipher.update(encryptedData, 'base64', 'utf8')
		decrypted += decipher.final('utf8')
		return JSON.parse(decrypted)
		// eslint-disable-next-line @typescript-eslint/no-unused-vars
	} catch (_error) {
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
