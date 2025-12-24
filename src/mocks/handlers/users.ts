import { http, HttpResponse } from 'msw'
import { wrapResponse, delay, isAuthenticated, unauthorizedResponse, notFoundResponse } from '../utils'
import { mutableState } from '../data/mockData'

const BASE_URL = 'http://localhost:8080/api'

export const userHandlers = [
    // Get All Users
    http.get(`${BASE_URL}/users`, async () => {
        await delay()
        return HttpResponse.json(wrapResponse(mutableState.users))
    }),

    // Get User by ID
    http.get(`${BASE_URL}/users/:userId`, async ({ params }) => {
        await delay()
        const { userId } = params
        const user = mutableState.users.find((u: { id: number }) => u.id === parseInt(userId as string))

        if (!user) {
            return HttpResponse.json(notFoundResponse('User not found'), { status: 404 })
        }

        return HttpResponse.json(wrapResponse(user))
    }),

    // Get My Info
    http.get(`${BASE_URL}/users/my-info`, async ({ request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const user = mutableState.users[0]
        return HttpResponse.json(wrapResponse(user))
    }),

    // Update User
    http.put(`${BASE_URL}/users/:userId`, async ({ params, request }) => {
        await delay()
        const { userId } = params
        const body = await request.json() as any
        const userIndex = mutableState.users.findIndex((u: { id: number }) => u.id === parseInt(userId as string))

        if (userIndex === -1) {
            return HttpResponse.json(notFoundResponse('User not found'), { status: 404 })
        }

        mutableState.users[userIndex] = {
            ...mutableState.users[userIndex],
            ...body,
            updatedAt: new Date().toISOString(),
        }

        return HttpResponse.json(wrapResponse(mutableState.users[userIndex]))
    }),

    // Delete User
    http.delete(`${BASE_URL}/users/:userId`, async ({ params }) => {
        await delay()
        const { userId } = params
        const userIndex = mutableState.users.findIndex((u: { id: number }) => u.id === parseInt(userId as string))

        if (userIndex === -1) {
            return HttpResponse.json(notFoundResponse('User not found'), { status: 404 })
        }

        mutableState.users.splice(userIndex, 1)

        return HttpResponse.json(wrapResponse({ success: true }), { status: 204 })
    }),
]
