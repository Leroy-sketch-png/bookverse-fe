import { http, HttpResponse } from 'msw'
import { wrapResponse, delay, isAuthenticated, unauthorizedResponse, notFoundResponse } from '../utils'
import { mutableState } from '../data/mockData'

const BASE_URL = 'http://localhost:8080/api'

export const shippingAddressHandlers = [
    // Get All Addresses
    http.get(`${BASE_URL}/v1/shipping-addresses`, async ({ request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        return HttpResponse.json(wrapResponse(mutableState.addresses))
    }),

    // Get Address by ID
    http.get(`${BASE_URL}/v1/shipping-addresses/:addressId`, async ({ params, request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const { addressId } = params
        const address = mutableState.addresses.find((a: { id: number }) => a.id === parseInt(addressId as string))

        if (!address) {
            return HttpResponse.json(notFoundResponse('Address not found'), { status: 404 })
        }

        return HttpResponse.json(wrapResponse(address))
    }),

    // Get Default Address
    http.get(`${BASE_URL}/v1/shipping-addresses/default`, async ({ request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const defaultAddress = mutableState.addresses.find((a: { isDefault: boolean }) => a.isDefault)

        if (!defaultAddress) {
            return HttpResponse.json(notFoundResponse('No default address set'), { status: 404 })
        }

        return HttpResponse.json(wrapResponse(defaultAddress))
    }),

    // Create Address
    http.post(`${BASE_URL}/v1/shipping-addresses`, async ({ request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const body = await request.json() as any

        const newAddress = {
            id: Math.max(...mutableState.addresses.map((a) => a.id), 0) + 1,
            userId: 1,
            fullName: body.fullName,
            phoneNumber: body.phoneNumber,
            addressLine1: body.addressLine1,
            addressLine2: body.addressLine2 || null,
            city: body.city,
            postalCode: body.postalCode,
            country: body.country,
            isDefault: body.isDefault || false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        }

        // If setting as default, unset others
        if (newAddress.isDefault) {
            mutableState.addresses.forEach((a: { isDefault: boolean }) => (a.isDefault = false))
        }

        mutableState.addresses.push(newAddress)

        return HttpResponse.json(wrapResponse(newAddress), { status: 201 })
    }),

    // Update Address
    http.put(`${BASE_URL}/v1/shipping-addresses/:addressId`, async ({ params, request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const { addressId } = params
        const body = await request.json() as any
        const addressIndex = mutableState.addresses.findIndex(
            (a: { id: number }) => a.id === parseInt(addressId as string)
        )

        if (addressIndex === -1) {
            return HttpResponse.json(notFoundResponse('Address not found'), { status: 404 })
        }

        mutableState.addresses[addressIndex] = {
            ...mutableState.addresses[addressIndex],
            ...body,
            updatedAt: new Date().toISOString(),
        }

        return HttpResponse.json(wrapResponse(mutableState.addresses[addressIndex]))
    }),

    // Set Default Address
    http.patch(`${BASE_URL}/v1/shipping-addresses/:addressId/default`, async ({ params, request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const { addressId } = params
        const addressIndex = mutableState.addresses.findIndex(
            (a: { id: number }) => a.id === parseInt(addressId as string)
        )

        if (addressIndex === -1) {
            return HttpResponse.json(notFoundResponse('Address not found'), { status: 404 })
        }

        // Unset all defaults
        mutableState.addresses.forEach((a: { isDefault: boolean }) => (a.isDefault = false))
        // Set this one as default
        mutableState.addresses[addressIndex].isDefault = true

        return HttpResponse.json(wrapResponse(mutableState.addresses[addressIndex]))
    }),

    // Delete Address
    http.delete(`${BASE_URL}/v1/shipping-addresses/:addressId`, async ({ params, request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const { addressId } = params
        const addressIndex = mutableState.addresses.findIndex(
            (a: { id: number }) => a.id === parseInt(addressId as string)
        )

        if (addressIndex === -1) {
            return HttpResponse.json(notFoundResponse('Address not found'), { status: 404 })
        }

        mutableState.addresses.splice(addressIndex, 1)

        return HttpResponse.json(wrapResponse({ success: true }), { status: 204 })
    }),
]
