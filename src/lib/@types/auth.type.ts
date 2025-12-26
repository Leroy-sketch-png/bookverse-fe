import { RoleEnum } from '@/lib/enums'

export type SignInDto = {
	emailOrUsername: string
	password: string
}

export type SignUpDto = {
	email: string
	password: string
	username: string
}

export type SignInResponse = {
	code: number
	message: string
	result: {
		token: string
		authenticated: boolean
		lastLogin: Date
		user: {
			id: number
			username: string
			email: string
			enabled: boolean
			roles: {
				id: number
				name: RoleEnum
			}[]
		}
	}
}

export type SignUpResponse = {
	code: number
	message: string
	result: string
}

export type VerifyOtpDto = {
	email: string
	otp: string
}

export type VerifyOtpResponse = {
	code: number
	message: string
	result: string
}

export type SendOtpDto = {
	email: string
}

export type SendOtpResponse = {
	code: number
	message: string
	result: string
}

export type SignInGoogleDto = {
	idToken: string
	accessToken?: string
	refreshToken?: string
}

export type SignInGoogleResponse = SignInResponse

export type RefreshTokenDto = {
	token: string
}

export type RefreshTokenResponse = SignInResponse

export type ChangePasswordDto = {
	email: string
	otp: string
	password: string
	confirmPassword: string
}

export type ChangePasswordResponse = SignInResponse

export type SellerRegistrationDto = {
	shopName: string
	shopDescription: string
	returnPolicy: string
	shippingPolicy: string
	responseTime: string
}

export type SellerRegistrationResponse = {
	code: number
	message: string
	result: {
		id: number
		shopName: string
		status: string
	}
}
