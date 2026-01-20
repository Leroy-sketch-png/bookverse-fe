import { SignInResponse } from '@/lib/@types'
import { storage } from '@/lib/storage'
import { handleAxiosError } from '@/lib/utils'
import { signIn } from '@/services/auth'
import { useAuthStore } from '@/store'
import { useMutation } from '@tanstack/react-query'

export function useSignIn() {
	const { setIsLoggedIn } = useAuthStore()

	return useMutation({
		mutationFn: signIn,
		onSuccess: (data: SignInResponse) => {
			setIsLoggedIn(true)
			storage.setAccessToken(data.result.token)
		},
		onError: (error: unknown) => handleAxiosError(error),
	})
}
