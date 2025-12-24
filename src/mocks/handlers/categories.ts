import { http, HttpResponse } from 'msw'
import { wrapResponse, delay, notFoundResponse } from '../utils'
import { mutableState } from '../data/mockData'

const BASE_URL = 'http://localhost:8080/api'

export const categoryHandlers = [
    // Get All Categories
    http.get(`${BASE_URL}/category/categories`, async () => {
        await delay()
        return HttpResponse.json(wrapResponse(mutableState.categories))
    }),

    // Create Category
    http.post(`${BASE_URL}/category`, async ({ request }) => {
        await delay()
        const body = await request.json() as any

        const nextId =
            mutableState.categories.length > 0
                ? Math.max(...mutableState.categories.map((c: { id: number }) => c.id)) + 1
                : 1

        const newCategory = {
            id: nextId,
            name: body.name,
            slug: body.slug || body.name.toLowerCase().replace(/\s+/g, '-'),
            description: body.description || '',
        }

        mutableState.categories.push(newCategory)

        return HttpResponse.json(wrapResponse(newCategory), { status: 201 })
    }),

    // Update Category
    http.put(`${BASE_URL}/category/:categoryId`, async ({ params, request }) => {
        await delay()
        const { categoryId } = params
        const body = await request.json() as any
        const categoryIndex = mutableState.categories.findIndex(
            (c: { id: number }) => c.id === parseInt(categoryId as string)
        )

        if (categoryIndex === -1) {
            return HttpResponse.json(notFoundResponse('Category not found'), { status: 404 })
        }

        mutableState.categories[categoryIndex] = {
            ...mutableState.categories[categoryIndex],
            ...body,
        }

        return HttpResponse.json(wrapResponse(mutableState.categories[categoryIndex]))
    }),

    // Delete Category
    http.delete(`${BASE_URL}/category/:categoryId`, async ({ params }) => {
        await delay()
        const { categoryId } = params
        const categoryIndex = mutableState.categories.findIndex(
            (c: { id: number }) => c.id === parseInt(categoryId as string)
        )

        if (categoryIndex === -1) {
            return HttpResponse.json(notFoundResponse('Category not found'), { status: 404 })
        }

        mutableState.categories.splice(categoryIndex, 1)

        return HttpResponse.json(wrapResponse({ success: true }), { status: 204 })
    }),
]
