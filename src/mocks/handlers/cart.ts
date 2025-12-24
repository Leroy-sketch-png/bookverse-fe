import { http, HttpResponse } from 'msw'
import { wrapResponse, delay, isAuthenticated, unauthorizedResponse } from '../utils'
import { mutableState, mockVouchers } from '../data/mockData'

const BASE_URL = 'http://localhost:8080/api'

// Helper to calculate cart totals
function calculateCartTotals(cart: any) {
    const subtotal = cart.cartItems.reduce(
        (sum: number, item: any) => sum + item.price * item.quantity,
        0
    )

    let discount = 0
    if (cart.voucher) {
        if (cart.voucher.discountType === 'PERCENTAGE') {
            discount = (subtotal * cart.voucher.discountValue) / 100
        } else if (cart.voucher.discountType === 'FIXED_AMOUNT') {
            discount = cart.voucher.discountValue
        }
    }

    cart.totalPrice = subtotal - discount
    cart.discount = discount
}

export const cartHandlers = [
    // Get Cart
    http.get(`${BASE_URL}/v1/cart`, async ({ request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const cart = mutableState.carts[0]
        calculateCartTotals(cart)

        return HttpResponse.json(wrapResponse(cart))
    }),

    // Apply Voucher
    http.post(`${BASE_URL}/v1/cart/voucher`, async ({ request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const url = new URL(request.url)
        const voucherCode = url.searchParams.get('voucherCode')

        if (!voucherCode) {
            return HttpResponse.json(
                { code: 400, message: 'Voucher code required', result: null },
                { status: 400 }
            )
        }

        const voucher = mockVouchers.find((v: { code: string }) => v.code === voucherCode)

        if (!voucher) {
            return HttpResponse.json(
                { code: 404, message: 'Voucher not found', result: null },
                { status: 404 }
            )
        }

        const cart = mutableState.carts[0]
        cart.voucher = voucher
        calculateCartTotals(cart)

        return HttpResponse.json(wrapResponse(cart))
    }),

    // Remove Voucher
    http.patch(`${BASE_URL}/v1/cart/voucher`, async ({ request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const cart = mutableState.carts[0]
        cart.voucher = null
        calculateCartTotals(cart)

        return HttpResponse.json(wrapResponse(cart))
    }),
]
