'use client'

import { useRefreshToken } from '@/hooks'
import { RefreshTokenResponse } from '@/lib/types'
import { handleAxiosError } from '@/lib/utils'
import { useEffect } from 'react'
import { useLocalStorage } from 'usehooks-ts'

export default function PollingClient() {
	const [accessToken, setAccessToken] = useLocalStorage('accessToken', '')
	const { mutate } = useRefreshToken()

	useEffect(() => {
		const fetchData = async () => {
			if (accessToken?.trim()) {
				mutate(
					{
						token: accessToken,
					},
					{
						onError: err => handleAxiosError(err),
						onSuccess: (data: RefreshTokenResponse) => {
							if (!data.code) {
								setAccessToken(data.result.token)
							}
						},
					},
				)
			}
		}

		fetchData()
		const interval = setInterval(fetchData, 5000)
		return () => clearInterval(interval)
	}, [accessToken, mutate, setAccessToken])

	return null
}
