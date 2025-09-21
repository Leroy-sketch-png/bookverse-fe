import { api } from '@/lib/axios'
import { SignInDto, SignUpDto } from '@/lib/types'

export const signIn = async (data: SignInDto) => {
	const res = await api.post('/api/auth/login', data)
	return res.data
}

export const signUp = async (data: SignUpDto) => {
	const res = await api.post('/api/auth/register', data)
	return res.data
}
