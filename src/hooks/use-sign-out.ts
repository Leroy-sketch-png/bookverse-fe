import { handleAxiosError } from '@/lib/utils'
import { signOut } from '@/services'
import { useAuthStore, useUserStore } from '@/store'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'react-toastify'

export const useSignOut = () => {
	const { setIsLoggedIn } = useAuthStore()
	const { setUser } = useUserStore()
	return useMutation({
		mutationFn: signOut,
		onSuccess: (data: { code: number; message: string; result: object }) => {
			if (!data.code) {
				toast.success('Logout successful!', {
					position: 'bottom-right',
				})
				setIsLoggedIn(false)
				localStorage.removeItem('accessToken')
				setUser(null)
			}
		},
		onError: error => handleAxiosError(error),
	})
}
