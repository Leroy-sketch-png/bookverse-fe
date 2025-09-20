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
