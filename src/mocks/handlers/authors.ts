import { http, HttpResponse } from 'msw'
import { wrapResponse, delay, notFoundResponse } from '../utils'
import { mutableState } from '../data/mockData'

export const authorHandlers = [
	// Get All Authors
	http.get(`${process.env.NEXT_PUBLIC_API_URL}/author`, async () => {
		await delay()
		return HttpResponse.json(wrapResponse(mutableState.authors))
	}),

	// Get Author by ID (OLID)
	http.get(
		`${process.env.NEXT_PUBLIC_API_URL}/author/:id`,
		async ({ params }) => {
			await delay()
			const { id } = params
			const author = mutableState.authors.find(
				a => a.id === Number(id),
			)

			if (!author) {
				return HttpResponse.json(notFoundResponse('Author not found'), {
					status: 404,
				})
			}

			return HttpResponse.json(wrapResponse(author))
		},
	),

	// Get Authors by Name
	http.get(
		`${process.env.NEXT_PUBLIC_API_URL}/author/name/:name`,
		async ({ params }) => {
			await delay()
			const { name } = params
			const searchName = (name as string).toLowerCase()
			const authors = mutableState.authors.filter((a: { name: string }) =>
				a.name.toLowerCase().includes(searchName),
			)

			return HttpResponse.json(wrapResponse(authors))
		},
	),

	// Get Authors by Nationality
	http.get(
		`${process.env.NEXT_PUBLIC_API_URL}/author/national/:national`,
		async ({ params }) => {
			await delay()
			const { national } = params
			const authors = mutableState.authors.filter(
				a =>
					a.nationality?.toLowerCase() === (national as string).toLowerCase(),
			)

			return HttpResponse.json(wrapResponse(authors))
		},
	),

	// Create Author
	http.post(
		`${process.env.NEXT_PUBLIC_API_URL}/author`,
		async ({ request }) => {
			await delay()
			const body = (await request.json()) as any

			const newAuthor = {
				id: Math.floor(Math.random() * 100000),
				name: body.name,
				bio: body.bio || '',
				dob: body.birthDate || undefined,
				nationality: body.nationality || undefined,
				avatar: body.photoUrl || '',
				booksCount: 0,
			}

			mutableState.authors.push(newAuthor)

			return HttpResponse.json(wrapResponse(newAuthor), { status: 201 })
		},
	),

	// Update Author
	http.put(
		`${process.env.NEXT_PUBLIC_API_URL}/author/:id`,
		async ({ params, request }) => {
			await delay()
			const { id } = params
			const body = (await request.json()) as any
			const authorIndex = mutableState.authors.findIndex(
				a => a.id === Number(id),
			)

			if (authorIndex === -1) {
				return HttpResponse.json(notFoundResponse('Author not found'), {
					status: 404,
				})
			}

			mutableState.authors[authorIndex] = {
				...mutableState.authors[authorIndex],
				...body,
			}

			return HttpResponse.json(wrapResponse(mutableState.authors[authorIndex]))
		},
	),

	// Delete Author
	http.delete(
		`${process.env.NEXT_PUBLIC_API_URL}/author/:id`,
		async ({ params }) => {
			await delay()
			const { id } = params
			const authorIndex = mutableState.authors.findIndex(
				a => a.id === Number(id),
			)

			if (authorIndex === -1) {
				return HttpResponse.json(notFoundResponse('Author not found'), {
					status: 404,
				})
			}

			mutableState.authors.splice(authorIndex, 1)

			return HttpResponse.json(wrapResponse({ success: true }), { status: 204 })
		},
	),
]
