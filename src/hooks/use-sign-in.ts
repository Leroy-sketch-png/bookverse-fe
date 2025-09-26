import { SignInResponse } from '@/lib/types'
import { handleAxiosError } from '@/lib/utils'
import { signIn } from '@/services/auth'
import { useUserStore } from '@/store'
import { useMutation } from '@tanstack/react-query'

export function useSignIn() {
	const { setUser } = useUserStore()
	return useMutation({
		mutationFn: signIn,
		onSuccess: (data: SignInResponse) => {
			if (!data.code) {
				localStorage.setItem('accessToken', data.result.token)
				setUser(data.result.user)
			}
		},
		onError: (error: any) => handleAxiosError(error),
	})
}
