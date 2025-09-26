import { VerifyOtpResponse } from '@/lib/types'
import { handleAxiosError } from '@/lib/utils'
import { verifyOtp } from '@/services'
import { useMutation } from '@tanstack/react-query'

export const useVerifyOtp = () => {
	return useMutation({
		mutationFn: verifyOtp,
		onSuccess: (data: VerifyOtpResponse) => {
			if (!data.code) {
				localStorage.removeItem('email')
			}
		},
		onError: error => handleAxiosError(error),
	})
}
