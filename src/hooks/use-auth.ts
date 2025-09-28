'use client'
import queryKeys from '@/configs/query-keys'
import routes from '@/configs/routes'
import { SignInResponse, User } from '@/lib/types'
import { handleAxiosError } from '@/lib/utils'
import { getMe, logOut, signIn } from '@/services'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { toast } from 'react-toastify'
import { useLocalStorage } from 'usehooks-ts'

export default function useAuth() {
	const queryClient = useQueryClient()
	const [isLoggedIn, setIsLoggedIn, removeIsLoggedIn] = useLocalStorage(
		'isLoggedIn',
		false,
	)
	const [accessToken, setAccessToken] = useLocalStorage('accessToken', '')
	const router = useRouter()

	const {
		data: accountInfo,
		error,
		isSuccess,
	} = useQuery<User | undefined>({
		queryKey: queryKeys.me,
		queryFn: getMe,
		enabled: isLoggedIn,
	})

	const { mutate: logIn, isPending: isLoggingIn } = useMutation({
		mutationFn: signIn,
		onSuccess: (data: SignInResponse) => {
			if (!data.code) {
				toast.success(data.message, {
					position: 'bottom-right',
				})
				setIsLoggedIn(true)
				setAccessToken(data.result.token)
				router.push(routes.dashboard)
			}
		},
		onError: error => handleAxiosError(error),
	})

	const { mutate: mutateLogout } = useMutation({
		mutationFn: logOut,
		onSuccess: () => {
			removeIsLoggedIn()
			queryClient.removeQueries({ queryKey: queryKeys.me })
		},
	})

	useEffect(() => {
		if (error) {
			toast.error('Your session has expired. Please log in again.', {
				position: 'bottom-right',
			})
			if (accessToken) mutateLogout(accessToken)
		}
	}, [error, removeIsLoggedIn, accessToken, mutateLogout])

	return {
		isLoggedIn: isLoggedIn && !!accountInfo,
		accountInfo,
		logOut,
		logIn,
		isLoggingIn,
		isSuccess: isLoggedIn ? isSuccess : true,
	}
}
