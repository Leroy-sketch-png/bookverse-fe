import { SignInResponse } from '@/lib/types'
import { handleAxiosError } from '@/lib/utils'
import { signIn } from '@/services/auth'
import { useUserStore } from '@/store'
import { useMutation } from '@tanstack/react-query'
import { useLocalStorage } from 'usehooks-ts'

export function useSignIn() {
	const { setUser } = useUserStore()
	const [isLoggedIn, setIsLoggedIn] = useLocalStorage('isLoggedIn', false)

	return useMutation({
		mutationFn: signIn,
		onSuccess: (data: SignInResponse) => {
			if (!data.code) {
				if (!isLoggedIn) setIsLoggedIn(true)
				localStorage.setItem('accessToken', data.result.token)
				setUser(data.result.user)
			}
		},
		onError: (error: any) => handleAxiosError(error),
	})
}
