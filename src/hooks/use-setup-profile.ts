import queryKeys from '@/configs/query-keys'
import { handleAxiosError } from '@/lib/utils'
import { setupProfile, updateProfile, updateAvatar } from '@/services'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'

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
			toast.success('Profile updated successfully!')
			// Invalidate user data to refetch updated profile
			queryClient.invalidateQueries({ queryKey: queryKeys.me })
		},
		onError: error => handleAxiosError(error),
	})
}

/**
 * Hook to update user avatar
 * Calls PATCH /api/me/avatar with multipart/form-data
 */
export const useUpdateAvatar = () => {
	const queryClient = useQueryClient()
	
	return useMutation({
		mutationKey: ['updateAvatar'],
		mutationFn: updateAvatar,
		onSuccess: () => {
			toast.success('Avatar updated successfully!')
			queryClient.invalidateQueries({ queryKey: queryKeys.me })
		},
		onError: error => handleAxiosError(error),
	})
}
