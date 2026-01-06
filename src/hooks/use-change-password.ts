import { handleAxiosError } from '@/lib/utils'
import { changePasswordAuth } from '@/services'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'react-toastify'

/**
 * Hook for authenticated password change
 * Vision: POST /api/v1/auth/change-password
 */
export const useChangePassword = () => {
	return useMutation({
		mutationKey: ['change-password'],
		mutationFn: changePasswordAuth,
		onSuccess: () => {
			toast.success('Password changed successfully')
		},
		onError: error => handleAxiosError(error),
	})
}
