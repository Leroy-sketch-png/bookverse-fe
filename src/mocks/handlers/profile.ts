import { http, HttpResponse } from 'msw'
import {
	wrapResponse,
	delay,
	isAuthenticated,
	unauthorizedResponse,
} from '../utils'
import { mutableState } from '../data/mockData'

export const profileHandlers = [
	// Get My Profile
	http.get(`${process.env.NEXT_PUBLIC_API_URL}/me`, async ({ request }) => {
		await delay()

		if (!isAuthenticated(request)) {
			return HttpResponse.json(unauthorizedResponse(), { status: 401 })
		}

		const profile = mutableState.profiles[0]
		return HttpResponse.json(wrapResponse(profile))
	}),

	// Create Profile
	http.post(`${process.env.NEXT_PUBLIC_API_URL}/me`, async ({ request }) => {
		await delay()

		if (!isAuthenticated(request)) {
			return HttpResponse.json(unauthorizedResponse(), { status: 401 })
		}

		const body = (await request.json()) as any

		const newProfile = {
			id: mutableState.profiles.length + 1,
			userId: 1,
			displayName: body.displayName || '',
			fullName: body.fullName || '',
			phoneNumber: body.phoneNumber || '',
			avatarUrl: body.avatarUrl || '',
			bio: body.bio || '',
			location: body.location || '',
			accountType: body.accountType || 'BUYER',
			ratingAvg: 0,
			ratingCount: 0,
			preferences: body.preferences || '',
			sellerSince: null,
			createdAt: new Date().toISOString(),
			updatedAt: new Date().toISOString(),
			version: 1,
		}

		mutableState.profiles.push(newProfile)

		return HttpResponse.json(wrapResponse(newProfile), { status: 201 })
	}),

	// Update My Profile
	http.put(`${process.env.NEXT_PUBLIC_API_URL}/me`, async ({ request }) => {
		await delay()

		if (!isAuthenticated(request)) {
			return HttpResponse.json(unauthorizedResponse(), { status: 401 })
		}

		const body = (await request.json()) as any
		const profile = mutableState.profiles[0]

		mutableState.profiles[0] = {
			...profile,
			...body,
			updatedAt: new Date().toISOString(),
			version: profile.version + 1,
		}

		return HttpResponse.json(wrapResponse(mutableState.profiles[0]))
	}),

	// Update Avatar
	http.patch(
		`${process.env.NEXT_PUBLIC_API_URL}/me/avatar`,
		async ({ request }) => {
			await delay()

			if (!isAuthenticated(request)) {
				return HttpResponse.json(unauthorizedResponse(), { status: 401 })
			}

			// Mock avatar upload - in reality this would handle multipart/form-data
			const profile = mutableState.profiles[0]
			mutableState.profiles[0] = {
				...profile,
				avatarUrl: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
				updatedAt: new Date().toISOString(),
			}

			return HttpResponse.json(
				wrapResponse({ avatarUrl: mutableState.profiles[0].avatarUrl }),
			)
		},
	),

	// Upgrade to Seller
	http.patch(
		`${process.env.NEXT_PUBLIC_API_URL}/me/upgrade-to-seller`,
		async ({ request }) => {
			await delay()

			if (!isAuthenticated(request)) {
				return HttpResponse.json(unauthorizedResponse(), { status: 401 })
			}

			const profile = mutableState.profiles[0]
			mutableState.profiles[0] = {
				...profile,
				accountType: 'SELLER',
				sellerSince: new Date().toISOString().split('T')[0],
				updatedAt: new Date().toISOString(),
			}

			return HttpResponse.json(wrapResponse(mutableState.profiles[0]))
		},
	),
]
