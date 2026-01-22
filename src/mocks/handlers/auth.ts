import { http, HttpResponse } from 'msw'
import {
	wrapResponse,
	generateMockJWT,
	delay,
	isAuthenticated,
	unauthorizedResponse,
} from '../utils'
import { mockUsers } from '../data/mockData'
import { apiEndpoints } from '@/configs/apis'

const apiBaseUrl = process.env.NEXT_PUBLIC_BASE_URL

export const authHandlers = [
	// Login
	http.post(`${apiBaseUrl}${apiEndpoints.auth.signIn}`, async ({ request }) => {
		await delay()
		const body = (await request.json()) as {
			emailOrUsername: string
			password: string
		}

		// Not happy case
		if (!body.emailOrUsername || !body.password) {
			return HttpResponse.json(
				{ code: 400, message: 'Missing required fields', result: null },
				{ status: 400 },
			)
		}

		const user = mockUsers[0]
		const token = generateMockJWT(user.id, user.username)

		return HttpResponse.json(
			wrapResponse({
				token,
				authenticated: true,
				lastLogin: new Date().toISOString(),
				user: {
					id: user.id,
					username: user.username,
					email: user.email,
					enabled: user.enabled,
					role: {
						name: user.role.name,
						description: user.role.description,
					},
				},
			}),
		)
	}),

	// Register User
	http.post(`${apiBaseUrl}${apiEndpoints.auth.signUp}`, async ({ request }) => {
		await delay()
		const body = (await request.json()) as {
			email: string
			username: string
			password: string
		}

		// Not happy case
		if (!body.email || !body.username || !body.password) {
			return HttpResponse.json(
				{ code: 400, message: 'Missing required fields', result: null },
				{ status: 400 },
			)
		}

		return HttpResponse.json({
			status: 200,
			message: null,
			result: 'OTP sent to email',
		})
	}),

	// Google OAuth Login
	http.post(`${apiBaseUrl}${apiEndpoints.auth.google}`, async ({ request }) => {
		await delay()
		const body = (await request.json()) as { code: string }

		// Not happy case
		if (!body.code) {
			return HttpResponse.json(
				{ code: 400, message: 'Missing required fields', result: null },
				{ status: 400 },
			)
		}

		const user = mockUsers[0]
		const token = generateMockJWT(user.id, user.username)

		return HttpResponse.json(
			wrapResponse({
				token,
				authenticated: true,
				lastLogin: new Date().toISOString(),
				user: {
					id: user.id,
					username: user.username,
					email: user.email,
					enabled: user.enabled,
					role: {
						name: user.role.name,
						description: user.role.description,
					},
				},
			}),
		)
	}),

	// Verify OTP
	http.post(
		`${apiBaseUrl}${apiEndpoints.auth.verifyOtp}`,
		async ({ request }) => {
			await delay()
			const body = (await request.json()) as { email: string; otp: string }

			// Not happy case
			if (!body.email || !body.otp) {
				return HttpResponse.json(
					{
						code: 400,
						message: 'Invalid OTP or email',
						result: null,
					},
					{ status: 400 },
				)
			}

			return HttpResponse.json({
				code: 1000,
				message: null,
				result: 'Email verified and account created',
			})
		},
	),

	// Send OTP
	http.post(
		`${apiBaseUrl}${apiEndpoints.auth.sendOtp}`,
		async ({ request }) => {
			await delay()
			const body = (await request.json()) as { email: string }

			// Not happy case
			if (!body.email) {
				return HttpResponse.json(
					{
						code: 400,
						message: 'Invalid email',
						result: null,
					},
					{ status: 400 },
				)
			}

			return HttpResponse.json({
				code: 1000,
				message: null,
				result: `OTP sent to ${body.email}`,
			})
		},
	),

	// Refresh Token
	http.post(
		`${apiBaseUrl}${apiEndpoints.auth.refreshToken}`,
		async ({ request }) => {
			await delay()
			const body = (await request.json()) as { token: string }

			// Not happy case
			if (!body.token) {
				return HttpResponse.json(
					{
						code: 400,
						message: 'Invalid token',
						result: null,
					},
					{ status: 400 },
				)
			}

			const user = mockUsers[0]
			const newToken = generateMockJWT(user.id, user.username)

			return HttpResponse.json(
				wrapResponse({
					token: newToken,
				}),
			)
		},
	),

	// Logout
	http.post(`${apiBaseUrl}${apiEndpoints.auth.logOut}`, async ({ request }) => {
		await delay()

		if (!isAuthenticated(request)) {
			return HttpResponse.json(unauthorizedResponse(), { status: 401 })
		}

		const body = (await request.json()) as { token: string }

		if (!body.token || body.token.trim().length === 0) {
			return HttpResponse.json(
				{ code: 400, message: 'Token is required', result: null },
				{ status: 400 },
			)
		}

		return HttpResponse.json({
			code: 200,
			message: 'Logout successful',
			result: null,
		})
	}),

	// Reset Password (Forgot Password Step 2 - OTP verification + new password)
	http.post(
		`${apiBaseUrl}${apiEndpoints.auth.resetPassword}`,
		async ({ request }) => {
			await delay()
			const body = (await request.json()) as {
				email: string
				otp: string
				password: string
				confirmPassword: string
			}

			// Not happy case
			if (!body.email || !body.otp || !body.password || !body.confirmPassword) {
				return HttpResponse.json(
					{
						code: 400,
						message: 'Invalid email, OTP, password, or confirmPassword',
						result: null,
					},
					{ status: 400 },
				)
			}

			const user = mockUsers[0]

			// Return updated user information
			return HttpResponse.json(
				wrapResponse({
					id: user.id,
					username: user.username,
					email: user.email,
					enabled: user.enabled,
					role: {
						name: user.role.name,
						description: user.role.description,
					},
				}),
			)
		},
	),

	// Introspect Token
	http.post(
		`${apiBaseUrl}${apiEndpoints.auth.introspect}`,
		async ({ request }) => {
			await delay()
			const body = (await request.json()) as { token: string }

			// Not happy case
			if (!body.token) {
				return HttpResponse.json(
					wrapResponse({
						valid: false,
					}),
				)
			}

			return HttpResponse.json(
				wrapResponse({
					valid: true,
				}),
			)
		},
	),
]
