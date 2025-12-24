import { http, HttpResponse } from 'msw'
import { wrapResponse, delay, isAuthenticated, unauthorizedResponse, notFoundResponse } from '../utils'
import { mutableState } from '../data/mockData'

const BASE_URL = 'http://localhost:8080/api'

// Helper to recalculate cart totals
function recalculateCart(cart: any) {
    const subtotal = cart.cartItems.reduce(
        (sum: number, item: { price: number; quantity: number }) => sum + item.price * item.quantity,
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

export const cartItemHandlers = [
    // Add Item to Cart
    http.post(`${BASE_URL}/v1/cart/items`, async ({ request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const body = await request.json() as { listingId: number; quantity: number }
        const cart = mutableState.carts[0]

        // Check if item already exists in cart
        const existingItemIndex = cart.cartItems.findIndex(
            (item: { listingId: number }) => item.listingId === body.listingId
        )

        const listing = mutableState.listings.find((l: { id: number }) => l.id === body.listingId)

        if (!listing) {
            return HttpResponse.json(notFoundResponse('Listing not found'), { status: 404 })
        }

        if (existingItemIndex > -1) {
            // Update quantity if item exists
            cart.cartItems[existingItemIndex].quantity += body.quantity
        } else {
            // Add new item
            const newId = Math.max(...cart.cartItems.map((item: any) => item.id), 0) + 1
            const newItem = {
                id: newId,
                listingId: body.listingId,
                quantity: body.quantity,
                price: listing.price,
                listing,
            }
            cart.cartItems.push(newItem)
        }

        recalculateCart(cart)

        return HttpResponse.json(wrapResponse(cart), { status: 201 })
    }),

    // Update Cart Item Quantity
    http.put(`${BASE_URL}/v1/cart/items/:listingId`, async ({ params, request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const { listingId } = params
        const url = new URL(request.url)
        const quantity = parseInt(url.searchParams.get('quantity') || '1')

        const cart = mutableState.carts[0]
        const itemIndex = cart.cartItems.findIndex(
            (item: { listingId: number }) => item.listingId === parseInt(listingId as string)
        )

        if (itemIndex === -1) {
            return HttpResponse.json(notFoundResponse('Cart item not found'), { status: 404 })
        }

        cart.cartItems[itemIndex].quantity = quantity
        recalculateCart(cart)

        return HttpResponse.json(wrapResponse(cart))
    }),

    // Remove Item from Cart
    http.delete(`${BASE_URL}/v1/cart/items/:listingId`, async ({ params, request }) => {
        await delay()

        if (!isAuthenticated(request)) {
            return HttpResponse.json(unauthorizedResponse(), { status: 401 })
        }

        const { listingId } = params
        const cart = mutableState.carts[0]
        const itemIndex = cart.cartItems.findIndex(
            (item: { listingId: number }) => item.listingId === parseInt(listingId as string)
        )

        if (itemIndex === -1) {
            return HttpResponse.json(notFoundResponse('Cart item not found'), { status: 404 })
        }

        cart.cartItems.splice(itemIndex, 1)
        recalculateCart(cart)

        return HttpResponse.json(wrapResponse(cart), { status: 204 })
    }),
]
