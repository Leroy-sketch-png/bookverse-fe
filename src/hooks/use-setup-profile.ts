import queryKeys from '@/configs/query-keys'
import { handleAxiosError } from '@/lib/utils'
import { setupProfile, updateProfile } from '@/services'
import { useMutation, useQueryClient } from '@tanstack/react-query'

export const useSetupProfile = () => {
	return useMutation({
		mutationKey: queryKeys.me,
		mutationFn: setupProfile,
		onError: error => handleAxiosError(error),
	})
}

/**
 * Hook to update user profile
 * Calls PUT /api/me with ProfileUpdateRequest
 */
export const useUpdateProfile = () => {
	const queryClient = useQueryClient()
	
	return useMutation({
		mutationKey: ['updateProfile'],
		mutationFn: updateProfile,
		onSuccess: () => {
			// Invalidate user data to refetch updated profile
			queryClient.invalidateQueries({ queryKey: queryKeys.me })
		},
		onError: error => handleAxiosError(error),
	})
}
