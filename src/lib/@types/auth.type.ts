/**
 * Auth types aligned with Vision 2.0 (vision/API_CONTRACTS.md)
 */

import { AccountTypeEnum, RoleEnum } from '@/lib/enums'
import { UserProfile } from './user.type'

// ─────────────────────────────────────────────────────────────────────────────
// Auth User (returned on login/register)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * User object returned in auth responses
 */
export interface AuthUser {
	id: number
	email: string
	username: string
	profile: UserProfile
	roles: RoleEnum[]
	accountType: AccountTypeEnum
	isVerified: boolean
}

// ─────────────────────────────────────────────────────────────────────────────
// Sign In
// ─────────────────────────────────────────────────────────────────────────────

export interface SignInDto {
	emailOrUsername: string
	password: string
}

export interface SignInResponse {
	code: number
	message?: string
	result: {
		token: string
		refreshToken?: string
		authenticated: boolean
		lastLogin?: string
		user: AuthUser
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// Sign Up
// ─────────────────────────────────────────────────────────────────────────────

export interface SignUpDto {
	email: string
	password: string
	username: string
	displayName?: string
	phone?: string
}

export interface SignUpResponse {
	code: number
	message?: string
	result: {
		token: string
		refreshToken?: string
		user: AuthUser
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// OTP Verification
// ─────────────────────────────────────────────────────────────────────────────

export interface VerifyOtpDto {
	email: string
	otp: string
}

export interface VerifyOtpResponse {
	code: number
	message?: string
	result: string
}

export interface SendOtpDto {
	email: string
}

export interface SendOtpResponse {
	code: number
	message?: string
	result: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Google Sign In
// ─────────────────────────────────────────────────────────────────────────────

export interface SignInGoogleDto {
	idToken: string
	accessToken?: string
	refreshToken?: string
}

export type SignInGoogleResponse = SignInResponse

// ─────────────────────────────────────────────────────────────────────────────
// Token Refresh
// ─────────────────────────────────────────────────────────────────────────────

export interface RefreshTokenDto {
	token: string
}

export interface RefreshTokenResponse {
	code: number
	message?: string
	result: {
		token: string
		refreshToken: string
	}
}

// ─────────────────────────────────────────────────────────────────────────────
// Password Reset (Forgot Password Flow - Step 2: OTP verification + new password)
// Used by: POST /auth/change-forgot-password
// ─────────────────────────────────────────────────────────────────────────────

export interface ChangePasswordDto {
	email: string
	otp: string
	password: string
	confirmPassword: string
}

export type ChangePasswordResponse = SignInResponse

// ─────────────────────────────────────────────────────────────────────────────
// Password Change (Authenticated - logged in user)
// Vision: POST /api/v1/auth/change-password
// ─────────────────────────────────────────────────────────────────────────────

export interface AuthChangePasswordRequest {
	currentPassword: string
	newPassword: string
}

export interface AuthChangePasswordResponse {
	success: boolean
	message: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Seller Registration
// ─────────────────────────────────────────────────────────────────────────────

export interface SellerRegistrationDto {
	shopName: string
	shopDescription: string
	returnPolicy: string
	shippingPolicy: string
	responseTime: string
}

export interface SellerRegistrationResponse {
	code: number
	message?: string
	result: {
		id: number
		shopName: string
		status: string
	}
}
