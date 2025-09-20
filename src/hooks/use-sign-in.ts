import { handleAxiosError } from '@/lib/utils'
import { signIn } from '@/services/auth'
import { useMutation } from '@tanstack/react-query'

export function useSignIn() {
	return useMutation({
		mutationFn: signIn,
		onError: (error: any) => handleAxiosError(error),
	})
}
