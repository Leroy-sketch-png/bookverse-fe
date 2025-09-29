import { handleAxiosError } from '@/lib/utils'
import { signOut } from '@/services'
import { useAuthStore } from '@/store'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'react-toastify'

export const useSignOut = () => {
	const { setIsLoggedIn } = useAuthStore()
	return useMutation({
		mutationFn: signOut,
		onSuccess: (data: { code: number; message: string; result: object }) => {
			if (!data.code) {
				toast.success('Logout successful!', {
					position: 'bottom-right',
				})
				setIsLoggedIn(false)
				localStorage.removeItem('accessToken')
			}
		},
		onError: error => handleAxiosError(error),
	})
}
