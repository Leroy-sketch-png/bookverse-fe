'use client'
import app from '@/configs/app'
import routes from '@/configs/routes'
import { refreshToken } from '@/services'
import axios from 'axios'
import { toast } from 'react-toastify'
import { storage, STORAGE_KEYS } from '@/lib/storage'

// Flag to prevent multiple refresh attempts
let isRefreshing = false
let failedQueue: Array<{
	resolve: (token: string) => void
	reject: (error: unknown) => void
}> = []

const processQueue = (error: unknown, token: string | null = null) => {
	failedQueue.forEach((prom) => {
		if (error) {
			prom.reject(error)
		} else {
			prom.resolve(token!)
		}
	})
	failedQueue = []
}

export const api = axios.create({
	// NEXT_PUBLIC_BASE_URL must include /api suffix (e.g., http://localhost:8080/api)
	// Fallback points to backend API, not frontend
	baseURL: process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080/api',
	headers: {
		'Content-Type': 'application/json',
	},
	timeout: app.AXIOS_TIMEOUT,
})

api.interceptors.request.use(
	config => {
		const token = storage.getAccessToken()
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

		// Only attempt refresh on 401, and not for auth endpoints or /me (guest browsing)
		const isAuthEndpoint = originalRequest.url?.includes('/auth/')
		const isMeEndpoint = originalRequest.url?.includes('/me')
		
		// CRITICAL: Check if there was ever a token. If not, this is a guest hitting a protected endpoint.
		// Don't show "session expired" — they never HAD a session.
		const hadToken = storage.getAccessToken() !== null
		
		if (error.response?.status === 401 && !originalRequest._retry && !isAuthEndpoint && !isMeEndpoint && hadToken) {
			originalRequest._retry = true
			
			// If already refreshing, queue this request
			if (isRefreshing) {
				return new Promise((resolve, reject) => {
					failedQueue.push({ resolve, reject })
				}).then(token => {
					originalRequest.headers['Authorization'] = `Bearer ${token}`
					return api(originalRequest)
				}).catch(err => Promise.reject(err))
			}
			
			isRefreshing = true
			
			try {
				// TODO: [SECURITY-DEFERRED] Vision specifies refreshToken via HttpOnly cookie
				// Current: BE accepts accessToken for refresh (grace period)
				// Post-sprint: BE returns separate refreshToken, set as HttpOnly cookie
				// See: vision/features/auth.md
				const currentToken = storage.getAccessToken()
				if (!currentToken) {
					throw new Error('No token available')
				}

				const data = await refreshToken({ token: currentToken })
				if (data.result?.token) {
					storage.setAccessToken(data.result.token)
					processQueue(null, data.result.token)
					originalRequest.headers['Authorization'] = `Bearer ${data.result.token}`
					return api(originalRequest)
				}

				throw new Error('Refresh failed - no token returned')
			} catch (err) {
				processQueue(err, null)
				
				// P0 CRITICAL: Kill ALL zombie state to prevent infinite 401 loop
				// Must clear BOTH localStorage AND Zustand persisted storage
				storage.clearAuth()
				if (typeof window !== 'undefined') {
					localStorage.removeItem('bookverse-auth-storage') // Zustand persisted state
				}
				
				toast.error('Your session has expired. Please log in again.', {
					position: 'bottom-right',
				})
				
				// P0 Fix: Preserve current location for redirect after re-login
				// This prevents losing checkout/order context on session expiry
				if (typeof window !== 'undefined') {
					const currentPath = window.location.pathname
					// Only preserve meaningful paths (not login, not home)
					const preservablePaths = ['/home/checkout', '/home/orders', '/seller/', '/account/']
					if (preservablePaths.some(p => currentPath.startsWith(p))) {
						sessionStorage.setItem('redirectAfterLogin', currentPath + window.location.search)
					}
				}
				
				window.location.href = routes.logIn
				return Promise.reject(err)
			} finally {
				isRefreshing = false
			}
		}

		// P0 Fix: Handle 429 Rate Limit responses with user-friendly message
		if (error.response?.status === 429) {
			const retryAfter = error.response.headers['retry-after']
			let message = 'Too many requests. Please slow down.'
			
			if (retryAfter) {
				const seconds = parseInt(retryAfter, 10)
				if (!isNaN(seconds)) {
					message = `Too many requests. Please wait ${seconds} second${seconds !== 1 ? 's' : ''} before trying again.`
				}
			}
			
			toast.warning(message, {
				position: 'bottom-right',
				autoClose: 5000,
			})
		}

		return Promise.reject(error)
	},
)

/**
 * Dedicated axios instance for AI endpoints.
 * 
 * AI calls hit external LLM providers (Groq, OpenRouter, etc.) which can take
 * 10-30+ seconds due to:
 * - Provider rotation and fallback on rate limits
 * - LLM inference time
 * - Network latency to external APIs
 * 
 * Using a separate instance prevents AI calls from blocking normal API timeout.
 */
export const aiApi = axios.create({
	baseURL: process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080/api',
	headers: {
		'Content-Type': 'application/json',
	},
	timeout: app.AXIOS_AI_TIMEOUT,
})

// Reuse the same interceptors for auth
aiApi.interceptors.request.use(
	config => {
		const token = localStorage.getItem('accessToken')
		if (token) {
			config.headers!['Authorization'] = `Bearer ${token}`
		}
		return config
	},
	error => Promise.reject(error),
)

// For AI endpoints, we don't do token refresh - just pass errors through
// If a 401 happens during AI call, user can retry after re-login
aiApi.interceptors.response.use(
	response => response,
	error => Promise.reject(error),
)
