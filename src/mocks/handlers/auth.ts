import { http, HttpResponse } from 'msw'
import { wrapResponse, generateMockJWT, delay, isAuthenticated, unauthorizedResponse } from '../utils'
import { mockUsers } from '../data/mockData'

const BASE_URL = 'http://localhost:8080/api'

export const authHandlers = [
    // Register User
    http.post(`${BASE_URL}/auth/register`, async () => {
        await delay()
        return HttpResponse.json(
            wrapResponse({ success: true }, 'OTP sent to email')
        )
    }),

    // Verify OTP
    http.post(`${BASE_URL}/auth/verify-otp`, async ({ request }) => {
        await delay()
        const body = await request.json() as { email: string; otp: string }

        return HttpResponse.json(
            wrapResponse({ success: true, email: body.email }, 'Account verified successfully')
        )
    }),

    // Login
    http.post(`${BASE_URL}/auth/login`, async ({ request }) => {
        await delay()
        const body = await request.json() as { emailOrUsername: string; password: string }

        // Find user by email or username
        const user = mockUsers.find(
            (u: { email: string; username: string }) => u.email === body.emailOrUsername || u.username === body.emailOrUsername
        )

        if (!user) {
            return HttpResponse.json(
                { code: 401, message: 'Invalid credentials', result: null },
                { status: 401 }
            )
        }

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
                    role: user.role,
                },
            })
        )
    }),

    // Google OAuth Login
    http.post(`${BASE_URL}/auth/google`, async ({ request }) => {
        await delay()
        const body = await request.json() as { code: string }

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
                    role: user.role,
                },
            })
        )
    }),

    // Introspect Token
    http.post(`${BASE_URL}/auth/introspect`, async ({ request }) => {
        await delay()
        const body = await request.json() as { token: string }

        return HttpResponse.json(
            wrapResponse({
                valid: body.token.length > 0,
                token: body.token,
            })
        )
    }),

    // Refresh Token
    http.post(`${BASE_URL}/auth/refresh`, async ({ request }) => {
        await delay()
        const body = await request.json() as { token: string }

        const user = mockUsers[0]
        const newToken = generateMockJWT(user.id, user.username)

        return HttpResponse.json(
            wrapResponse({
                token: newToken,
                refreshToken: body.token,
            })
        )
    }),

    // Logout
    http.post(`${BASE_URL}/auth/logout`, async ({ request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        return HttpResponse.json(wrapResponse({ success: true }, 'Logged out successfully'))
    }),

    // Send OTP
    http.post(`${BASE_URL}/auth/send-otp`, async ({ request }) => {
        await delay()
        const body = await request.json() as { email: string }

        return HttpResponse.json(
            wrapResponse({ success: true, email: body.email }, 'OTP sent to email')
        )
    }),

    // Change Forgotten Password
    http.post(`${BASE_URL}/auth/change-forgot-password`, async ({ request }) => {
        await delay()
        const body = await request.json() as { email: string; otp: string; newPassword: string }

        return HttpResponse.json(
            wrapResponse({ success: true }, 'Password changed successfully')
        )
    }),
]
