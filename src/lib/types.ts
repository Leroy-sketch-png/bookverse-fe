import { AccountTypeEnum, RoleEnum } from '@/lib/enums'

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

export type User = {
	id: number
	userId: number
	fullName: string
	location: string
	accountType: string
	preferences: string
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

export type GetMeResponse = {
	code: number
	message: string
	result: User
}

export type SetupProfileDto = {
	fullName: string
	location: string
	accountType: AccountTypeEnum
	preferences: string
	phoneNumber: string
	bio?: string
}

export type SetupProfileResponse = GetMeResponse

export interface Book {
	id: string
	title: string
	price: number
	coverImage?: string
	author: string
	category?: string
}

export interface Pagination {
	total: number
	limit: number
	has_next: boolean
	page: number
}

export interface BooksResult {
	pagination: Pagination
	data: Book[]
}

export interface BooksResponse {
	code: number
	message: string
	result: BooksResult
}

export interface GetBooksParams {
	q?: string
	author_id?: string
	category_id?: string
	page?: number
	limit?: number
}
