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
		const accessToken = localStorage.getItem('accessToken')
		const originalRequest = error.config

		if (error.response?.status === 401 && !originalRequest._retry) {
			originalRequest._retry = true
			try {
				if (!accessToken) {
					toast.error('Your session has expired. Please log in again.', {
						position: 'bottom-right',
					})
					localStorage.clear()
					window.location.href = routes.logIn
					return
				}

				const data = await refreshToken({ token: accessToken })
				if (!data.code && data.result?.token) {
					localStorage.setItem('accessToken', data.result.token)
					originalRequest.headers['Authorization'] =
						`Bearer ${data.result.token}`
				}

				return api(originalRequest)
			} catch (err) {
				localStorage.removeItem('accessToken')
				window.location.href = routes.logIn
				return Promise.reject(err)
			}
		}

		return Promise.reject(error)
	},
)
