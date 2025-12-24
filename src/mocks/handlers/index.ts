import { authHandlers } from './auth'
import { bookHandlers } from './books'
import { authorHandlers } from './authors'
import { categoryHandlers } from './categories'
import { listingHandlers } from './listings'
import { cartHandlers } from './cart'
import { cartItemHandlers } from './cart-items'
import { voucherHandlers } from './vouchers'
import { shippingAddressHandlers } from './shipping-addresses'
import { profileHandlers } from './profile'
import { userHandlers } from './users'
import { roleHandlers } from './roles'

// Combine all handlers from different domains
export const handlers = [
    ...authHandlers,
    ...bookHandlers,
    ...authorHandlers,
    ...categoryHandlers,
    ...listingHandlers,
    ...cartHandlers,
    ...cartItemHandlers,
    ...voucherHandlers,
    ...shippingAddressHandlers,
    ...profileHandlers,
    ...userHandlers,
    ...roleHandlers,
]
