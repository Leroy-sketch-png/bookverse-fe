import { handleAxiosError } from '@/lib/utils'
import { signInGoogle } from '@/services'
import { useMutation } from '@tanstack/react-query'

export const useGoogle = () => {
	return useMutation({
		mutationFn: signInGoogle,
		onError: error => handleAxiosError(error),
	})
}
