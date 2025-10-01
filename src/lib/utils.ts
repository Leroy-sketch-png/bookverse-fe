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
