import { http, HttpResponse } from 'msw'
import { wrapResponse, delay } from '../utils'
import { mockRoles } from '../data/mockData'

const mutableRoles = [...mockRoles]

export const roleHandlers = [
	// Get All Roles
	http.get(`${process.env.NEXT_PUBLIC_API_URL}/roles`, async () => {
		await delay()
		return HttpResponse.json(wrapResponse(mutableRoles))
	}),

	// Create Role
	http.post(`${process.env.NEXT_PUBLIC_API_URL}/roles`, async ({ request }) => {
		await delay()
		const body = (await request.json()) as any

		const newId = Math.max(...mutableRoles.map(r => r.id), 0) + 1

		const newRole = {
			id: newId,
			name: body.name,
			description: body.description || '',
		}

		mutableRoles.push(newRole)

		return HttpResponse.json(wrapResponse(newRole), { status: 201 })
	}),
]
