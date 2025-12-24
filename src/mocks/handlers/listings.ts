import { http, HttpResponse } from 'msw'
import { wrapResponse, delay, notFoundResponse, isAuthenticated, unauthorizedResponse } from '../utils'
import { mutableState } from '../data/mockData'

const BASE_URL = 'http://localhost:8080/api'

export const listingHandlers = [
    // Get All Listings
    http.get(`${BASE_URL}/listing/all`, async () => {
        await delay()
        return HttpResponse.json(wrapResponse(mutableState.listings))
    }),

    // Get Listing by ID
    http.get(`${BASE_URL}/listing/:id`, async ({ params }) => {
        await delay()
        const { id } = params
        const listing = mutableState.listings.find((l: { id: number }) => l.id === parseInt(id as string))

        if (!listing) {
            return HttpResponse.json(notFoundResponse('Listing not found'), { status: 404 })
        }

        return HttpResponse.json(wrapResponse(listing))
    }),

    // Create Listing
    http.post(`${BASE_URL}/listing/create`, async ({ request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const body = await request.json() as any

        const newId = Math.max(...mutableState.listings.map((l) => l.id), 0) + 1

        const newListing = {
            id: newId,
            bookMetaId: body.bookMetaId,
            bookTitle: body.listing.titleOverride || 'New Book Listing',
            sellerId: 2, // Mock seller ID
            sellerName: 'Jane Doe',
            titleOverride: body.listing.titleOverride || null,
            price: body.listing.price,
            currency: body.listing.currency || 'USD',
            condition: body.listing.condition,
            quantity: body.listing.quantity,
            location: 'Vietnam',
            status: 'ACTIVE',
            visibility: true,
            platformFeePercent: 5.0,
            suggestedPriceLow: body.listing.price * 0.8,
            suggestedPriceHigh: body.listing.price * 1.2,
            views: 0,
            likes: 0,
            soldCount: 0,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            photos: body.photos || [],
        }

        mutableState.listings.push(newListing)

        return HttpResponse.json(wrapResponse(newListing), { status: 201 })
    }),

    // Update Listing
    http.put(`${BASE_URL}/listing/update`, async ({ request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const url = new URL(request.url)
        const id = url.searchParams.get('id')
        const body = await request.json() as any

        if (!id) {
            return HttpResponse.json(notFoundResponse('Listing ID required'), { status: 400 })
        }

        const listingIndex = mutableState.listings.findIndex((l: { id: number }) => l.id === parseInt(id))

        if (listingIndex === -1) {
            return HttpResponse.json(notFoundResponse('Listing not found'), { status: 404 })
        }

        mutableState.listings[listingIndex] = {
            ...mutableState.listings[listingIndex],
            ...body,
            updatedAt: new Date().toISOString(),
        }

        return HttpResponse.json(wrapResponse(mutableState.listings[listingIndex]))
    }),

    // Update Sold Count
    http.put(`${BASE_URL}/listing/sell/:quantity`, async ({ params, request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const { quantity } = params
        const url = new URL(request.url)
        const id = url.searchParams.get('id')

        if (!id) {
            return HttpResponse.json(notFoundResponse('Listing ID required'), { status: 400 })
        }

        const listingIndex = mutableState.listings.findIndex((l: { id: number }) => l.id === parseInt(id))

        if (listingIndex === -1) {
            return HttpResponse.json(notFoundResponse('Listing not found'), { status: 404 })
        }

        const soldQty = parseInt(quantity as string)
        mutableState.listings[listingIndex].soldCount += soldQty
        mutableState.listings[listingIndex].quantity -= soldQty

        return HttpResponse.json(wrapResponse(mutableState.listings[listingIndex]))
    }),

    // Toggle Like
    http.put(`${BASE_URL}/listing/toggle-like`, async ({ request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const url = new URL(request.url)
        const id = url.searchParams.get('id')

        if (!id) {
            return HttpResponse.json(notFoundResponse('Listing ID required'), { status: 400 })
        }

        const listingIndex = mutableState.listings.findIndex((l: { id: number }) => l.id === parseInt(id))

        if (listingIndex === -1) {
            return HttpResponse.json(notFoundResponse('Listing not found'), { status: 404 })
        }

        // Toggle like (simple increment/decrement for demo)
        mutableState.listings[listingIndex].likes += 1

        return HttpResponse.json(
            wrapResponse({ liked: true, likes: mutableState.listings[listingIndex].likes })
        )
    }),

    // Soft Delete Listing
    http.put(`${BASE_URL}/listing/soft-delete`, async ({ request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const url = new URL(request.url)
        const id = url.searchParams.get('id')

        if (!id) {
            return HttpResponse.json(notFoundResponse('Listing ID required'), { status: 400 })
        }

        const listingIndex = mutableState.listings.findIndex((l: { id: number }) => l.id === parseInt(id))

        if (listingIndex === -1) {
            return HttpResponse.json(notFoundResponse('Listing not found'), { status: 404 })
        }

        mutableState.listings[listingIndex].status = 'INACTIVE'

        return HttpResponse.json(wrapResponse({ success: true }))
    }),

    // Hard Delete Listing
    http.delete(`${BASE_URL}/listing/delete`, async ({ request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const url = new URL(request.url)
        const id = url.searchParams.get('id')

        if (!id) {
            return HttpResponse.json(notFoundResponse('Listing ID required'), { status: 400 })
        }

        const listingIndex = mutableState.listings.findIndex((l: { id: number }) => l.id === parseInt(id))

        if (listingIndex === -1) {
            return HttpResponse.json(notFoundResponse('Listing not found'), { status: 404 })
        }

        mutableState.listings.splice(listingIndex, 1)

        return HttpResponse.json(wrapResponse({ success: true }), { status: 204 })
    }),
]
