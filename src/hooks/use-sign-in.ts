import { SignInResponse } from '@/lib/types'
import { handleAxiosError } from '@/lib/utils'
import { signIn } from '@/services/auth'
import { useAuthStore } from '@/store'
import { useMutation } from '@tanstack/react-query'

export function useSignIn() {
	const { setIsLoggedIn } = useAuthStore()

	return useMutation({
		mutationFn: signIn,
		onSuccess: (data: SignInResponse) => {
			if (!data.code) {
				setIsLoggedIn(true)
				localStorage.setItem('accessToken', data.result.token)
			}
		},
		onError: (error: any) => handleAxiosError(error),
	})
}
