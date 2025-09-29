'use client'

import { useRefreshToken } from '@/hooks'
import { RefreshTokenResponse } from '@/lib/types'
import { useEffect, useState } from 'react'

export default function PollingClient() {
	const [, setAccessToken] = useState<string>('')
	const { mutate } = useRefreshToken()

	useEffect(() => {
		const token = localStorage.getItem('accessToken') ?? ''
		setAccessToken(token)
		const fetchData = async () => {
			if (token.trim()) {
				mutate(
					{ token },
					{
						onSuccess: (data: RefreshTokenResponse) => {
							if (!data.code) {
								localStorage.setItem('accessToken', data.result.token)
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
	}, [mutate])

	return null
}
