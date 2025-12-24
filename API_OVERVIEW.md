# Bookverse API Overview

## Quick Start

**Base URL**: `http://localhost:8080`
**Swagger UI**: `http://localhost:8080/swagger-ui.html`
**OpenAPI Docs**: `http://localhost:8080/v3/api-docs`

## Authentication

Most endpoints require JWT authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

### Getting a Token

1. **Register**: `POST /api/auth/register` → `POST /api/auth/verify-otp`
2. **Login**: `POST /api/auth/login`
3. **Google OAuth**: `POST /api/auth/google`

## API Endpoints Summary

### 1. Authentication (`/api/auth`) 🔓 Public

| Method | Endpoint                           | Description                   | Auth Required |
| ------ | ---------------------------------- | ----------------------------- | ------------- |
| POST   | `/api/auth/register`               | Register new user (sends OTP) | No            |
| POST   | `/api/auth/verify-otp`             | Verify OTP and create account | No            |
| POST   | `/api/auth/login`                  | Login with credentials        | No            |
| POST   | `/api/auth/google`                 | Google OAuth login            | No            |
| POST   | `/api/auth/refresh`                | Refresh access token          | No            |
| POST   | `/api/auth/introspect`             | Validate JWT token            | No            |
| POST   | `/api/auth/logout`                 | Logout (invalidate token)     | Yes           |
| POST   | `/api/auth/send-otp`               | Send OTP to email             | No            |
| POST   | `/api/auth/change-forgot-password` | Reset password with OTP       | No            |

### 2. Books (`/api/books`) 🔓 Public

| Method | Endpoint                       | Description                  | Auth Required |
| ------ | ------------------------------ | ---------------------------- | ------------- |
| GET    | `/api/books`                   | Get all books (with filters) | No            |
| GET    | `/api/books/{bookId}`          | Get book by ID               | No            |
| POST   | `/api/books/from-open-library` | Create book from ISBN        | No            |

**Query Parameters for GET /api/books**:

- `q`: Search query
- `author_id`: Filter by author
- `category_id`: Filter by category
- `page`: Page number
- `limit`: Items per page

### 3. Authors (`/api/author`)

| Method | Endpoint                          | Description        | Auth Required |
| ------ | --------------------------------- | ------------------ | ------------- |
| GET    | `/api/author`                     | Get all authors    | No            |
| GET    | `/api/author/{id}`                | Get author by OLID | No            |
| GET    | `/api/author/name/{name}`         | Search by name     | No            |
| GET    | `/api/author/national/{national}` | Get by nationality | No            |
| POST   | `/api/author`                     | Create author      | Yes           |
| PUT    | `/api/author/{id}`                | Update author      | Yes           |
| DELETE | `/api/author/{id}`                | Delete author      | Yes           |

### 4. Categories (`/api/category`)

| Method | Endpoint                     | Description        | Auth Required |
| ------ | ---------------------------- | ------------------ | ------------- |
| GET    | `/api/category/categories`   | Get all categories | No            |
| POST   | `/api/category`              | Create category    | Yes           |
| PUT    | `/api/category/{categoryId}` | Update category    | Yes           |
| DELETE | `/api/category/{categoryId}` | Delete category    | Yes           |

### 5. Listings (`/api/listing`)

| Method | Endpoint                       | Description         | Auth Required |
| ------ | ------------------------------ | ------------------- | ------------- |
| GET    | `/api/listing/all`             | Get all listings    | No            |
| GET    | `/api/listing/{id}`            | Get listing by ID   | No            |
| POST   | `/api/listing/create`          | Create new listing  | Yes           |
| PUT    | `/api/listing/update`          | Update listing      | Yes           |
| PUT    | `/api/listing/sell/{quantity}` | Update sold count   | Yes           |
| PUT    | `/api/listing/soft-delete`     | Soft delete listing | Yes           |
| DELETE | `/api/listing/delete`          | Hard delete listing | Yes           |
| PUT    | `/api/listing/toggle-like`     | Like/unlike listing | Yes           |

### 6. Cart (`/api/v1/cart`) 🔒 Protected

| Method | Endpoint               | Description              |
| ------ | ---------------------- | ------------------------ |
| GET    | `/api/v1/cart`         | Get current user's cart  |
| POST   | `/api/v1/cart/voucher` | Apply voucher to cart    |
| PATCH  | `/api/v1/cart/voucher` | Remove voucher from cart |

### 7. Cart Items (`/api/v1/cart/items`) 🔒 Protected

| Method | Endpoint                         | Description           |
| ------ | -------------------------------- | --------------------- |
| POST   | `/api/v1/cart/items`             | Add item to cart      |
| PUT    | `/api/v1/cart/items/{listingId}` | Update item quantity  |
| DELETE | `/api/v1/cart/items/{listingId}` | Remove item from cart |

### 8. Shipping Addresses (`/api/v1/shipping-addresses`) 🔒 Protected

| Method | Endpoint                                         | Description          |
| ------ | ------------------------------------------------ | -------------------- |
| GET    | `/api/v1/shipping-addresses`                     | Get all addresses    |
| GET    | `/api/v1/shipping-addresses/{addressId}`         | Get specific address |
| GET    | `/api/v1/shipping-addresses/default`             | Get default address  |
| POST   | `/api/v1/shipping-addresses`                     | Create address       |
| PUT    | `/api/v1/shipping-addresses/{addressId}`         | Update address       |
| PATCH  | `/api/v1/shipping-addresses/{addressId}/default` | Set as default       |
| DELETE | `/api/v1/shipping-addresses/{addressId}`         | Delete address       |

### 9. User Profile (`/api/me`) 🔒 Protected

| Method | Endpoint                    | Description               |
| ------ | --------------------------- | ------------------------- |
| GET    | `/api/me`                   | Get current user profile  |
| POST   | `/api/me`                   | Create user profile       |
| PUT    | `/api/me`                   | Update user profile       |
| PATCH  | `/api/me/avatar`            | Update avatar (multipart) |
| PATCH  | `/api/me/upgrade-to-seller` | Upgrade to seller         |

### 10. Users (`/users`) 🔒 Protected

| Method | Endpoint          | Description           |
| ------ | ----------------- | --------------------- |
| GET    | `/users`          | Get all users         |
| GET    | `/users/{userId}` | Get user by ID        |
| GET    | `/users/my-info`  | Get current user info |
| PUT    | `/users/{userId}` | Update user           |
| DELETE | `/users/{userId}` | Delete user           |

### 11. Vouchers (`/api/vouchers`)

| Method | Endpoint               | Description         | Auth Required |
| ------ | ---------------------- | ------------------- | ------------- |
| GET    | `/api/vouchers/{code}` | Get voucher by code | No            |
| POST   | `/api/vouchers`        | Create voucher      | Yes (Admin)   |
| DELETE | `/api/vouchers/{id}`   | Delete voucher      | Yes (Admin)   |

### 12. Roles (`/roles`) 🔒 Protected

| Method | Endpoint | Description   |
| ------ | -------- | ------------- |
| GET    | `/roles` | Get all roles |
| POST   | `/roles` | Create role   |

---

## Common Request/Response Examples

### 1. User Registration Flow

**Step 1: Register**

```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "username": "johndoe",
  "password": "SecurePass123"
}
```

**Step 2: Verify OTP**

```http
POST /api/auth/verify-otp
Content-Type: application/json

{
  "email": "user@example.com",
  "otp": "123456"
}
```

### 2. Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "username": "johndoe",
  "password": "SecurePass123"
}
```

**Response:**

```json
{
	"token": "eyJhbGciOiJIUzUxMiJ9...",
	"refreshToken": "eyJhbGciOiJIUzUxMiJ9...",
	"expiresIn": 3600,
	"refreshExpiresIn": 36000
}
```

### 3. Get Books with Filters

```http
GET /api/books?q=harry+potter&category_id=1&page=0&limit=20
```

### 4. Add Item to Cart

```http
POST /api/v1/cart/items
Authorization: Bearer <token>
Content-Type: application/json

{
  "listingId": 123,
  "quantity": 2
}
```

### 5. Create Listing

```http
POST /api/listing/create
Authorization: Bearer <token>
Content-Type: application/json

{
  "bookMetaId": 456,
  "price": 29.99,
  "quantity": 5,
  "condition": "LIKE_NEW",
  "description": "Great condition book",
  "status": "ACTIVE"
}
```

### 6. Update User Profile

```http
PUT /api/me
Authorization: Bearer <token>
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "+1234567890",
  "bio": "Book lover"
}
```

### 7. Upload Avatar

```http
PATCH /api/me/avatar
Authorization: Bearer <token>
Content-Type: multipart/form-data

avatar: <file>
```

### 8. Apply Voucher to Cart

```http
POST /api/v1/cart/voucher
Authorization: Bearer <token>
Content-Type: application/json

{
  "voucherCode": "SAVE10"
}
```

---

## Data Models

### User

```typescript
{
  id: string,
  username: string,
  email: string,
  roles: string[],
  createdAt: string,
  updatedAt: string
}
```

### UserProfile

```typescript
{
  id: string,
  firstName: string,
  lastName: string,
  phoneNumber: string,
  bio: string,
  avatarUrl: string,
  membershipType: "BASIC" | "PREMIUM" | "SELLER"
}
```

### Book (BookMeta)

```typescript
{
  id: number,
  title: string,
  isbn: string,
  publisher: string,
  publicationDate: string,
  pageCount: number,
  language: string,
  description: string,
  coverImageUrl: string,
  authors: Author[],
  categories: Category[]
}
```

### Listing

```typescript
{
  id: number,
  bookMeta: BookMeta,
  seller: User,
  price: number,
  quantity: number,
  soldCount: number,
  condition: "NEW" | "LIKE_NEW" | "GOOD" | "ACCEPTABLE" | "POOR",
  description: string,
  status: "ACTIVE" | "SOLD" | "INACTIVE",
  photos: string[],
  createdAt: string,
  updatedAt: string
}
```

### Cart

```typescript
{
  id: number,
  userId: string,
  items: CartItem[],
  voucher: Voucher | null,
  subtotal: number,
  discount: number,
  total: number
}
```

### CartItem

```typescript
{
  id: number,
  listing: Listing,
  quantity: number,
  price: number,
  subtotal: number
}
```

### ShippingAddress

```typescript
{
  id: number,
  recipientName: string,
  phoneNumber: string,
  addressLine1: string,
  addressLine2: string,
  city: string,
  state: string,
  postalCode: string,
  country: string,
  isDefault: boolean
}
```

### Voucher

```typescript
{
  id: number,
  code: string,
  description: string,
  discountType: "PERCENTAGE" | "FIXED_AMOUNT",
  discountValue: number,
  minOrderValue: number,
  maxDiscountAmount: number,
  startDate: string,
  endDate: string,
  usageLimit: number,
  usedCount: number,
  isActive: boolean
}
```

---

## Enumerations

### BookCondition

- `NEW`
- `LIKE_NEW`
- `GOOD`
- `ACCEPTABLE`
- `POOR`

### ListingStatus

- `ACTIVE`
- `SOLD`
- `INACTIVE`

### MembershipType

- `BASIC`
- `PREMIUM`
- `SELLER`

### DiscountType

- `PERCENTAGE`
- `FIXED_AMOUNT`

### RoleName

- `ROLE_USER`
- `ROLE_ADMIN`
- `ROLE_SELLER`

### OrderStatus

- `PENDING`
- `CONFIRMED`
- `SHIPPED`
- `DELIVERED`
- `CANCELLED`

### PaymentStatus

- `PENDING`
- `COMPLETED`
- `FAILED`
- `REFUNDED`

---

## Error Responses

All error responses follow this format:

```json
{
	"timestamp": "2025-12-23T10:30:00.000+00:00",
	"status": 400,
	"error": "Bad Request",
	"message": "Validation failed",
	"path": "/api/cart/items"
}
```

### Common HTTP Status Codes

| Code | Meaning               | When it occurs             |
| ---- | --------------------- | -------------------------- |
| 200  | OK                    | Successful GET, PUT, PATCH |
| 201  | Created               | Successful POST            |
| 204  | No Content            | Successful DELETE          |
| 400  | Bad Request           | Invalid request data       |
| 401  | Unauthorized          | Missing or invalid token   |
| 403  | Forbidden             | Insufficient permissions   |
| 404  | Not Found             | Resource not found         |
| 409  | Conflict              | Resource already exists    |
| 500  | Internal Server Error | Server error               |

---

## Frontend Integration Tips

### 1. Setup Axios Instance

```javascript
import axios from 'axios'

const api = axios.create({
	baseURL: 'http://localhost:8080',
	headers: {
		'Content-Type': 'application/json',
	},
})

// Add token to requests
api.interceptors.request.use(config => {
	const token = localStorage.getItem('accessToken')
	if (token) {
		config.headers.Authorization = `Bearer ${token}`
	}
	return config
})

// Handle token refresh on 401
api.interceptors.response.use(
	response => response,
	async error => {
		if (error.response?.status === 401) {
			const refreshToken = localStorage.getItem('refreshToken')
			if (refreshToken) {
				try {
					const { data } = await axios.post(
						'http://localhost:8080/api/auth/refresh',
						{
							token: refreshToken,
						},
					)
					localStorage.setItem('accessToken', data.token)
					error.config.headers.Authorization = `Bearer ${data.token}`
					return axios(error.config)
				} catch (refreshError) {
					// Redirect to login
					window.location.href = '/login'
				}
			}
		}
		return Promise.reject(error)
	},
)

export default api
```

### 2. API Service Examples

```javascript
// auth.service.js
export const authService = {
	register: data => api.post('/api/auth/register', data),
	verifyOtp: (email, otp) => api.post('/api/auth/verify-otp', { email, otp }),
	login: credentials => api.post('/api/auth/login', credentials),
	googleLogin: token => api.post('/api/auth/google', { token }),
	logout: () => api.post('/api/auth/logout'),
	refreshToken: token => api.post('/api/auth/refresh', { token }),
}

// book.service.js
export const bookService = {
	getBooks: params => api.get('/api/books', { params }),
	getBook: id => api.get(`/api/books/${id}`),
	createFromISBN: isbn => api.post('/api/books/from-open-library', { isbn }),
}

// cart.service.js
export const cartService = {
	getCart: () => api.get('/api/v1/cart'),
	addItem: (listingId, quantity) =>
		api.post('/api/v1/cart/items', { listingId, quantity }),
	updateItem: (listingId, quantity) =>
		api.put(`/api/v1/cart/items/${listingId}`, { quantity }),
	removeItem: listingId => api.delete(`/api/v1/cart/items/${listingId}`),
	applyVoucher: code => api.post('/api/v1/cart/voucher', { voucherCode: code }),
	removeVoucher: () => api.patch('/api/v1/cart/voucher'),
}

// listing.service.js
export const listingService = {
	getListings: () => api.get('/api/listing/all'),
	getListing: id => api.get(`/api/listing/${id}`),
	createListing: data => api.post('/api/listing/create', data),
	updateListing: data => api.put('/api/listing/update', data),
	toggleLike: listingId => api.put('/api/listing/toggle-like', { listingId }),
}

// user.service.js
export const userService = {
	getProfile: () => api.get('/api/me'),
	updateProfile: data => api.put('/api/me', data),
	uploadAvatar: file => {
		const formData = new FormData()
		formData.append('avatar', file)
		return api.patch('/api/me/avatar', formData, {
			headers: { 'Content-Type': 'multipart/form-data' },
		})
	},
	upgradeToSeller: () => api.patch('/api/me/upgrade-to-seller'),
}

// address.service.js
export const addressService = {
	getAddresses: () => api.get('/api/v1/shipping-addresses'),
	getAddress: id => api.get(`/api/v1/shipping-addresses/${id}`),
	getDefault: () => api.get('/api/v1/shipping-addresses/default'),
	createAddress: data => api.post('/api/v1/shipping-addresses', data),
	updateAddress: (id, data) =>
		api.put(`/api/v1/shipping-addresses/${id}`, data),
	setDefault: id => api.patch(`/api/v1/shipping-addresses/${id}/default`),
	deleteAddress: id => api.delete(`/api/v1/shipping-addresses/${id}`),
}
```

### 3. React Hook Examples

```javascript
// useAuth.js
import { useState, useEffect } from 'react'
import { authService } from './services/auth.service'

export const useAuth = () => {
	const [user, setUser] = useState(null)
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		const token = localStorage.getItem('accessToken')
		if (token) {
			// Validate token and get user info
			api
				.get('/users/my-info')
				.then(({ data }) => setUser(data))
				.catch(() => localStorage.removeItem('accessToken'))
				.finally(() => setLoading(false))
		} else {
			setLoading(false)
		}
	}, [])

	const login = async credentials => {
		const { data } = await authService.login(credentials)
		localStorage.setItem('accessToken', data.token)
		localStorage.setItem('refreshToken', data.refreshToken)
		const userInfo = await api.get('/users/my-info')
		setUser(userInfo.data)
		return data
	}

	const logout = async () => {
		await authService.logout()
		localStorage.removeItem('accessToken')
		localStorage.removeItem('refreshToken')
		setUser(null)
	}

	return { user, loading, login, logout }
}

// useCart.js
import { useState, useEffect } from 'react'
import { cartService } from './services/cart.service'

export const useCart = () => {
	const [cart, setCart] = useState(null)
	const [loading, setLoading] = useState(true)

	const fetchCart = async () => {
		try {
			const { data } = await cartService.getCart()
			setCart(data)
		} catch (error) {
			console.error('Failed to fetch cart:', error)
		} finally {
			setLoading(false)
		}
	}

	useEffect(() => {
		fetchCart()
	}, [])

	const addItem = async (listingId, quantity) => {
		await cartService.addItem(listingId, quantity)
		await fetchCart()
	}

	const updateItem = async (listingId, quantity) => {
		await cartService.updateItem(listingId, quantity)
		await fetchCart()
	}

	const removeItem = async listingId => {
		await cartService.removeItem(listingId)
		await fetchCart()
	}

	return { cart, loading, addItem, updateItem, removeItem, refetch: fetchCart }
}
```

---

## CORS Configuration

The backend allows all origins in development mode. For production, configure:

```properties
# application.properties
app.frontend.url=https://your-frontend-domain.com
```

---

## Testing with cURL

### Register and Login

```bash
# Register
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","username":"testuser","password":"Test123"}'

# Verify OTP
curl -X POST http://localhost:8080/api/auth/verify-otp \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","otp":"123456"}'

# Login
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","password":"Test123"}'
```

### Get Books

```bash
curl http://localhost:8080/api/books?page=0&limit=10
```

### Get Cart (Authenticated)

```bash
curl -X GET http://localhost:8080/api/v1/cart \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Database Schema

**Database**: PostgreSQL
**Host**: localhost:5432
**Database Name**: bookversedb

Key tables:

- `users` - User accounts
- `user_profile` - User profiles
- `book_meta` - Book information
- `listing` - Book listings for sale
- `cart` - Shopping carts
- `cart_item` - Cart items
- `orders` - Purchase orders
- `order_item` - Order items
- `payment` - Payments
- `shipping_address` - Delivery addresses
- `voucher` - Discount vouchers
- `author` - Authors
- `category` - Categories

---

## Additional Resources

- **Swagger UI**: http://localhost:8080/swagger-ui.html (Interactive API testing)
- **OpenAPI JSON**: http://localhost:8080/v3/api-docs (Machine-readable spec)
- **Docker Compose**: Use `docker-compose up` to start PostgreSQL

---

## Support

For issues or questions, refer to the Swagger documentation at http://localhost:8080/swagger-ui.html for detailed request/response schemas and interactive testing.
