'use client'
import app from '@/configs/app'
import routes from '@/configs/routes'
import { useRefreshToken } from '@/hooks'
import { RefreshTokenResponse } from '@/lib/types'
import { handleAxiosError } from '@/lib/utils'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { useLocalStorage } from 'usehooks-ts'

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
		const router = useRouter()
		const { mutate } = useRefreshToken()
		const [accessToken, setAccessToken, removeAccessToken] = useLocalStorage(
			'accessToken',
			'',
		)
		const originalRequest = error.config

		if (error.response?.status === 401 && !originalRequest._retry) {
			originalRequest._retry = true
			try {
				if (!accessToken) {
					toast.error('Your session has expired. Please log in again.', {
						position: 'bottom-right',
					})
					router.push(routes.logIn)
					return
				}

				mutate(
					{ token: accessToken },
					{
						onSuccess: (data: RefreshTokenResponse) => {
							if (!data.code) setAccessToken(data.result.token)
						},
						onError: err => handleAxiosError(err),
					},
				)

				if (accessToken?.trim())
					originalRequest.headers['Authorization'] = `Bearer ${accessToken}`

				return api(originalRequest)
			} catch (err) {
				removeAccessToken()
				router.push(routes.logIn)
				return Promise.reject(err)
			}
		}

		return Promise.reject(error)
	},
)
