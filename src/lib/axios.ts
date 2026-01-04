'use client'
import app from '@/configs/app'
import routes from '@/configs/routes'
import { refreshToken } from '@/services'
import axios from 'axios'
import { toast } from 'react-toastify'

export const api = axios.create({
	baseURL: process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000/api',
	headers: {
		'Content-Type': 'application/json',
	},
	timeout: app.AXIOS_TIMEOUT,
})

api.interceptors.request.use(
	config => {
		const token = localStorage.getItem('accessToken')
		if (token) {
			config.headers!['Authorization'] = `Bearer ${token}`
		}
		return config
	},
	error => Promise.reject(error),
)

api.interceptors.response.use(
	response => response,
	async error => {
		const originalRequest = error.config

		if (error.response?.status === 401 && !originalRequest._retry) {
			originalRequest._retry = true
			try {
				// TODO: [SECURITY] Vision specifies refreshToken should be sent via HttpOnly cookie
				// Current implementation uses accessToken for refresh (BE accepts this in grace period)
				// Proper fix requires:
				// 1. BE: Return separate refreshToken in SignInResponse
				// 2. BE: Set refreshToken as HttpOnly cookie
				// 3. FE: Remove token from body, rely on cookie
				// See: vision/features/auth.md
				const currentToken = localStorage.getItem('accessToken')
				if (!currentToken) {
					toast.error('Your session has expired. Please log in again.', {
						position: 'bottom-right',
					})
					localStorage.clear()
					window.location.href = routes.logIn
					return Promise.reject(error)
				}

				const data = await refreshToken({ token: currentToken })
				if (data.result?.token) {
					localStorage.setItem('accessToken', data.result.token)
					originalRequest.headers['Authorization'] =
						`Bearer ${data.result.token}`
					return api(originalRequest)
				}

				// No new token returned, force re-login
				throw new Error('Refresh failed')
			} catch (err) {
				localStorage.removeItem('accessToken')
				window.location.href = routes.logIn
				return Promise.reject(err)
			}
		}

		return Promise.reject(error)
	},
)
