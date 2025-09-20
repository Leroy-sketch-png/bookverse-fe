import { api } from '@/lib/axios'
import { SignInDto } from '@/lib/types'

export const signIn = async (data: SignInDto) => {
	const res = await api.post('/api/auth/login', data)
	return res.data
}
