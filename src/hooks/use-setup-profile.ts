import queryKeys from '@/configs/query-keys'
import { handleAxiosError } from '@/lib/utils'
import { setupProfile, updateProfile, updateAvatar } from '@/services'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'react-toastify'

/**
 * Journey 3 Fix #10: Invalidate user cache after profile setup.
 * Before: Dashboard showed stale data ("Reader" instead of display name).
 * After: Cache invalidated, fresh user data fetched immediately.
 */
export const useSetupProfile = () => {
	const queryClient = useQueryClient()
	
	return useMutation({
		mutationKey: queryKeys.me,
		mutationFn: setupProfile,
		onSuccess: () => {
			// Invalidate user cache so dashboard fetches fresh profile
			queryClient.invalidateQueries({ queryKey: queryKeys.me })
		},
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
