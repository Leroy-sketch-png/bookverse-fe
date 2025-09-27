import { handleAxiosError } from '@/lib/utils'
import { sendOtp } from '@/services'
import { useMutation } from '@tanstack/react-query'

export const useSendOtp = () => {
	return useMutation({
		mutationFn: sendOtp,
		onError: error => handleAxiosError(error),
	})
}
