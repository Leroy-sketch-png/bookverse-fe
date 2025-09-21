import { handleAxiosError } from '@/lib/utils'
import { signUp } from '@/services/auth'
import { useMutation } from '@tanstack/react-query'

export function useSignUp() {
	return useMutation({
		mutationFn: signUp,
		onError: (error: any) => handleAxiosError(error),
	})
}
