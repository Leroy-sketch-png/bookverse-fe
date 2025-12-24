import { type DefaultBodyType } from 'msw'

/**
 * Wraps data in the standard BookVerse API response format
 */
export function wrapResponse<T extends DefaultBodyType>(
    result: T,
    message?: string
) {
    return {
        code: 1000,
        message: message || undefined,
        result,
    }
}

/**
 * Extracts Bearer token from Authorization header
 */
export function extractToken(request: Request): string | null {
    const authHeader = request.headers.get('Authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return null
    }
    return authHeader.substring(7)
}

/**
 * Generates a mock JWT token for testing
 */
export function generateMockJWT(userId: number, username: string): string {
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
    const payload = btoa(
        JSON.stringify({
            sub: username,
            userId,
            iat: Math.floor(Date.now() / 1000),
            exp: Math.floor(Date.now() / 1000) + 3600,
        })
    )
    const signature = btoa('mock-signature')
    return `${header}.${payload}.${signature}`
}

/**
 * Checks if request has valid authentication
 */
export function isAuthenticated(request: Request): boolean {
    const token = extractToken(request)
    return token !== null && token.length > 0
}

/**
 * Adds realistic network delay to mock responses
 */
export async function delay(ms: number = 300): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
}

/**
 * Returns an unauthorized error response
 */
export function unauthorizedResponse() {
    return {
        code: 401,
        message: 'Unauthorized',
        result: null,
    }
}

/**
 * Returns a not found error response
 */
export function notFoundResponse(message: string = 'Resource not found') {
    return {
        code: 404,
        message,
        result: null,
    }
}
