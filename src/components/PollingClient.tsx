'use client'

import { useRefreshToken } from '@/hooks'
import { RefreshTokenResponse } from '@/lib/@types'
import { decodeJWT } from '@/lib/utils'
import { storage } from '@/lib/storage'
import { useCallback, useEffect, useRef, useState } from 'react'

export default function PollingClient() {
	const [accessToken, setAccessToken] = useState<string>('')
	const { mutate } = useRefreshToken()
	const refreshTimeout = useRef<NodeJS.Timeout | null>(null)
	const isFetching = useRef(false)

	useEffect(() => {
		const token = storage.getAccessToken() ?? ''
		setAccessToken(token)
	}, [])

	const scheduleRefresh = useCallback(
		(token: string) => {
			const exp = decodeJWT(token).exp * 1000
			const delay = Math.max(exp - Date.now() - 60_000, 0)

			if (refreshTimeout.current) clearTimeout(refreshTimeout.current)
			refreshTimeout.current = setTimeout(() => {
				if (isFetching.current) return
				isFetching.current = true
				mutate(
					{ token },
					{
						onSuccess: (data: RefreshTokenResponse) => {
							storage.setAccessToken(data.result.token)
							setAccessToken(data.result.token)
							scheduleRefresh(data.result.token)
						},
						onSettled: () => {
							isFetching.current = false
						},
					},
				)
			}, delay)
		},
		[mutate],
	)

	useEffect(() => {
		if (!accessToken) return
		scheduleRefresh(accessToken)
		return () => {
			if (refreshTimeout.current) clearTimeout(refreshTimeout.current)
		}
	}, [accessToken, scheduleRefresh])

	return null
}
