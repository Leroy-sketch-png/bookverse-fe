import queryKeys from '@/configs/query-keys'
import { handleAxiosError } from '@/lib/utils'
import { setupProfile } from '@/services'
import { useMutation } from '@tanstack/react-query'

export const useSetupProfile = () => {
	return useMutation({
		mutationKey: queryKeys.me,
		mutationFn: setupProfile,
		onError: error => handleAxiosError(error),
	})
}
