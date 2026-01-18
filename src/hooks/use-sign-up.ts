import { SignUpResponse } from '@/lib/@types'
import { handleAxiosError } from '@/lib/utils'
import { signUp } from '@/services/auth'
import { useAppStore } from '@/store'
import { useMutation } from '@tanstack/react-query'

export function useSignUp() {
	const { setEmailOtpVerified } = useAppStore()
	return useMutation({
		mutationFn: signUp,
		onSuccess: (data: SignUpResponse, variables) => {
			setEmailOtpVerified(variables.email)
		},
		onError: (error: unknown) => handleAxiosError(error),
	})
}
