import { handleAxiosError } from '@/lib/utils'
import { refreshToken } from '@/services'
import { useMutation } from '@tanstack/react-query'

export const useRefreshToken = () => {
	return useMutation({
		mutationFn: refreshToken,
		onError: (error) => handleAxiosError(error),
	})
}
