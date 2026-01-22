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

// Request OTP for forgot password flow (checks if email exists)
export const requestForgotPasswordOtp = async (email: string) => {
	const res = await api.post(apiEndpoints.auth.forgotPassword, { email })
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

// Reset password after forgot password OTP verification (Step 2 of forgot password flow)
export const resetPassword = async (resetPasswordDto: ChangePasswordDto) => {
	const res = await api.post(
		apiEndpoints.auth.resetPassword,
		resetPasswordDto,
	)
	return res.data
}

export const signOut = async (token: string) => {
	const res = await api.post(apiEndpoints.auth.logOut, {
		token,
	})
	return res.data
}
