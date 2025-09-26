import { SignUpResponse } from '@/lib/types'
import { handleAxiosError } from '@/lib/utils'
import { signUp } from '@/services/auth'
import { useMutation } from '@tanstack/react-query'

export function useSignUp() {
	return useMutation({
		mutationFn: signUp,
		onSuccess: (data: SignUpResponse, variables) => {
			if (!data.code) {
				localStorage.setItem('email', variables.email)
			}
		},
		onError: (error: any) => handleAxiosError(error),
	})
}
