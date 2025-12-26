import { apiEndpoints } from '@/configs/apis'
import {
	ChangePasswordDto,
	RefreshTokenDto,
	SendOtpDto,
	SignInDto,
	SignUpDto,
	VerifyOtpDto,
} from '@/lib/@types'
import { api } from '@/lib/axios'

export const signIn = async (data: SignInDto) => {
	const res = await api.post(apiEndpoints.auth.signIn, data)
	return res.data
}

export const signUp = async (data: SignUpDto) => {
	const res = await api.post(apiEndpoints.auth.signUp, data)
	return res.data
}

export const signInGoogle = async (token: string) => {
	const res = await api.post(apiEndpoints.auth.google, { code: token })
	return res.data
}

export const verifyOtp = async (verifyOtpDto: VerifyOtpDto) => {
	const res = await api.post(apiEndpoints.auth.verifyOtp, verifyOtpDto)
	return res.data
}

export const sendOtp = async (sendOtpDto: SendOtpDto) => {
	const res = await api.post(apiEndpoints.auth.sendOtp, sendOtpDto)
	return res.data
}

export const refreshToken = async (refreshTokenDto: RefreshTokenDto) => {
	const res = await api.post(apiEndpoints.auth.refreshToken, refreshTokenDto)
	return res.data
}

export const logOut = async (token: string) => {
	const res = await api.post(apiEndpoints.auth.logOut, {
		token,
	})
	return res.data
}

export const changePassword = async (changePasswordDto: ChangePasswordDto) => {
	const res = await api.post(
		apiEndpoints.auth.changePassword,
		changePasswordDto,
	)
	return res.data
}

export const signOut = async (token: string) => {
	const res = await api.post(apiEndpoints.auth.logOut, {
		token,
	})
	return res.data
}
