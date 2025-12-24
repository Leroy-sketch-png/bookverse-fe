import { http, HttpResponse } from 'msw'
import { wrapResponse, delay, notFoundResponse, isAuthenticated, unauthorizedResponse } from '../utils'
import { mockVouchers } from '../data/mockData'

const BASE_URL = 'http://localhost:8080/api'

const mutableVouchers = [...mockVouchers]

export const voucherHandlers = [
    // Get Voucher by Code
    http.get(`${BASE_URL}/vouchers/:code`, async ({ params }) => {
        await delay()
        const { code } = params
        const voucher = mutableVouchers.find((v: { code: string }) => v.code === code)

        if (!voucher) {
            return HttpResponse.json(notFoundResponse('Voucher not found'), { status: 404 })
        }

        return HttpResponse.json(wrapResponse(voucher))
    }),

    // Create Voucher (Admin only)
    http.post(`${BASE_URL}/vouchers`, async ({ request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const body = await request.json() as any

        const newVoucher = {
            id: Math.max(...mutableVouchers.map((v) => v.id), 0) + 1,
            code: body.code,
            discountType: body.discountType,
            discountValue: body.discountValue,
            minOrderValue: body.minOrderValue || 0,
            description: body.description || '',
            validTo: body.validTo,
            maxUsagePerUser: body.maxUsagePerUser || 1,
            usageLimit: body.usageLimit || 100,
            usedCount: 0,
            isActive: true,
        }

        mutableVouchers.push(newVoucher)

        return HttpResponse.json(wrapResponse(newVoucher), { status: 201 })
    }),

    // Delete Voucher (Admin only)
    http.delete(`${BASE_URL}/vouchers/:id`, async ({ params, request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const { id } = params
        const voucherIndex = mutableVouchers.findIndex((v: { id: number }) => v.id === parseInt(id as string))

        if (voucherIndex === -1) {
            return HttpResponse.json(notFoundResponse('Voucher not found'), { status: 404 })
        }

        mutableVouchers.splice(voucherIndex, 1)

        return HttpResponse.json(wrapResponse({ success: true }), { status: 204 })
    }),
]
