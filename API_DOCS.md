# BookVerse API Documentation

**Base URL:** `http://localhost:8080` (or your deployed server URL)

**Note:** Your project already has Swagger UI available at `/swagger-ui.html` when running.

---

## Table of Contents

- [Standard Response Format](#standard-response-format)
- [Authentication](#authentication)
- [User Management](#user-management)
- [User Profile](#user-profile)
- [Books](#books)
- [Authors](#authors)
- [Categories](#categories)
- [Listings (Products)](#listings-products)
- [Cart](#cart)
- [Cart Items](#cart-items)
- [Vouchers](#vouchers)
- [Shipping Addresses](#shipping-addresses)
- [Roles](#roles)

---

## Standard Response Format

All endpoints return responses in this format:

```json
{
	"code": 1000,
	"message": "Optional message",
	"result": {}
}
```

| Field     | Type   | Description                                               |
| --------- | ------ | --------------------------------------------------------- |
| `code`    | int    | Status code (1000 = success, HTTP error codes for errors) |
| `message` | string | Optional message                                          |
| `result`  | T      | Response payload                                          |

---

## Authentication

**Base Path:** `/api/auth`

### Register User

```
POST /api/auth/register
```

**Request Body:**

```json
{
	"email": "user@example.com",
	"username": "username123",
	"password": "password123"
}
```

**Response:** OTP sent to email

---

### Login

```
POST /api/auth/login
```

**Request Body:**

```json
{
	"emailOrUsername": "user@example.com",
	"password": "password123"
}
```

**Response:**

```json
{
	"result": {
		"token": "jwt_token_here",
		"authenticated": true,
		"lastLogin": "2024-01-01T12:00:00",
		"user": {
			"id": 1,
			"username": "username123",
			"email": "user@example.com",
			"enabled": true,
			"role": { "name": "USER" }
		}
	}
}
```

---

### Login with Google

```
POST /api/auth/google
```

**Request Body:**

```json
{
	"code": "google_authorization_code"
}
```

---

### Introspect Token

```
POST /api/auth/introspect
```

**Request Body:**

```json
{
	"token": "jwt_token_here"
}
```

---

### Refresh Token

```
POST /api/auth/refresh
```

**Request Body:**

```json
{
	"token": "refresh_token_here"
}
```

---

### Logout 🔒

```
POST /api/auth/logout
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**

```json
{
	"token": "jwt_token_here"
}
```

---

### Send OTP

```
POST /api/auth/send-otp
```

**Request Body:**

```json
{
	"email": "user@example.com"
}
```

---

### Verify OTP

```
POST /api/auth/verify-otp
```

**Request Body:**

```json
{
	"email": "user@example.com",
	"otp": "123456"
}
```

---

### Change Forgotten Password

```
POST /api/auth/change-forgot-password
```

**Request Body:**

```json
{
	"email": "user@example.com",
	"otp": "123456",
	"newPassword": "newpassword123"
}
```

---

## User Management

**Base Path:** `/users`

### Get All Users

```
GET /users
```

---

### Get User by ID

```
GET /users/{userId}
```

---

### Get My Info 🔒

```
GET /users/my-info
```

**Headers:** `Authorization: Bearer <token>`

---

### Update User

```
PUT /users/{userId}
```

---

### Delete User

```
DELETE /users/{userId}
```

---

## User Profile

**Base Path:** `/api`

### Create Profile 🔒

```
POST /api/me
```

**Headers:** `Authorization: Bearer <token>`

---

### Get My Profile 🔒

```
GET /api/me
```

**Headers:** `Authorization: Bearer <token>`

**Response:**

```json
{
	"result": {
		"id": 1,
		"userId": 1,
		"displayName": "John Doe",
		"fullName": "John Doe",
		"phoneNumber": "1234567890",
		"avatarUrl": "https://...",
		"bio": "Book lover",
		"location": "Vietnam",
		"accountType": "BUYER",
		"ratingAvg": 4.5,
		"ratingCount": 10,
		"preferences": "...",
		"sellerSince": "2024-01-01",
		"createdAt": "2024-01-01 12:00:00",
		"updatedAt": "2024-01-01 12:00:00",
		"version": 1
	}
}
```

---

### Update My Profile 🔒

```
PUT /api/me
```

**Headers:** `Authorization: Bearer <token>`

---

### Update Avatar 🔒

```
PATCH /api/me/avatar
```

**Headers:** `Authorization: Bearer <token>`  
**Content-Type:** `multipart/form-data`

**Form Data:** `file` - Image file

---

### Upgrade to Seller 🔒

```
PATCH /api/me/upgrade-to-seller
```

**Headers:** `Authorization: Bearer <token>`

---

## Books

**Base Path:** `/api/books`

### Get All Books

```
GET /api/books
```

**Query Parameters:**
| Param | Type | Description |
|-------|------|-------------|
| `q` | string | Search query |
| `author_id` | string | Filter by author |
| `category_id` | string | Filter by category |
| `page` | int | Page number (default: 0) |
| `limit` | int | Items per page (default: 20) |

---

### Get Book by ID

```
GET /api/books/{bookId}
```

---

### Create Book from Open Library

```
POST /api/books/from-open-library
```

**Request Body:**

```json
{
	"isbn": "9780123456789"
}
```

---

## Authors

**Base Path:** `/api/author`

### Get All Authors

```
GET /api/author
```

---

### Get Author by ID

```
GET /api/author/{id}
```

**Response:**

```json
{
	"result": {
		"olid": "OL123456A",
		"name": "Author Name",
		"bio": "...",
		"birthDate": "1950-01-01",
		"nationality": "American",
		"photoUrl": "https://..."
	}
}
```

---

### Get Authors by Name

```
GET /api/author/name/{name}
```

---

### Get Authors by Nationality

```
GET /api/author/national/{national}
```

---

### Create Author

```
POST /api/author
```

---

### Update Author

```
PUT /api/author/{id}
```

---

### Delete Author

```
DELETE /api/author/{id}
```

---

## Categories

**Base Path:** `/api/category`

### Get All Categories

```
GET /api/category/categories
```

---

### Create Category

```
POST /api/category
```

---

### Update Category

```
PUT /api/category/{categoryId}
```

---

### Delete Category

```
DELETE /api/category/{categoryId}
```

---

## Listings (Products)

**Base Path:** `/api/listing`

### Get All Listings

```
GET /api/listing/all
```

**Response:**

```json
{
	"result": [
		{
			"id": 1,
			"bookMetaId": 1,
			"bookTitle": "Book Title",
			"sellerId": 1,
			"sellerName": "Seller Name",
			"titleOverride": "Custom Title",
			"price": 29.99,
			"currency": "USD",
			"condition": "GOOD",
			"quantity": 5,
			"location": "Vietnam",
			"status": "ACTIVE",
			"visibility": true,
			"platformFeePercent": 5.0,
			"suggestedPriceLow": 20.0,
			"suggestedPriceHigh": 40.0,
			"views": 100,
			"likes": 10,
			"soldCount": 5,
			"createdAt": "2024-01-01T12:00:00",
			"updatedAt": "2024-01-01T12:00:00",
			"photos": []
		}
	]
}
```

---

### Get Listing by ID 🔒

```
GET /api/listing/{id}
```

---

### Create Listing 🔒

```
POST /api/listing/create
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**

```json
{
	"bookMetaId": 1,
	"bookMetaPayload": null,
	"listing": {
		"price": 29.99,
		"currency": "USD",
		"condition": "GOOD",
		"quantity": 5
	},
	"photos": [{ "url": "https://...", "isPrimary": true }]
}
```

---

### Update Listing 🔒

```
PUT /api/listing/update?id={listingId}
```

**Headers:** `Authorization: Bearer <token>`

---

### Update Sold Count 🔒

```
PUT /api/listing/sell/{quantity}?id={listingId}
```

---

### Toggle Like 🔒

```
PUT /api/listing/toggle-like?id={listingId}
```

---

### Soft Delete Listing 🔒

```
PUT /api/listing/soft-delete?id={listingId}
```

---

### Hard Delete Listing 🔒

```
DELETE /api/listing/delete?id={listingId}
```

---

## Cart

**Base Path:** `/api/v1/cart`

### Get Cart 🔒

```
GET /api/v1/cart
```

**Headers:** `Authorization: Bearer <token>`

**Response:**

```json
{
	"result": {
		"id": 1,
		"userId": 1,
		"totalPrice": 59.99,
		"discount": 5.0,
		"voucher": {
			"code": "SAVE10",
			"discountType": "PERCENTAGE",
			"discountValue": 10
		},
		"cartItems": [{ "listingId": 1, "quantity": 2, "price": 29.99 }]
	}
}
```

---

### Apply Voucher 🔒

```
POST /api/v1/cart/voucher?voucherCode={code}
```

---

### Remove Voucher 🔒

```
PATCH /api/v1/cart/voucher
```

---

## Cart Items

**Base Path:** `/api/v1/cart/items`

### Add Item to Cart 🔒

```
POST /api/v1/cart/items
```

**Headers:** `Authorization: Bearer <token>`

**Request Body:**

```json
{
	"listingId": 1,
	"quantity": 2
}
```

---

### Update Cart Item Quantity 🔒

```
PUT /api/v1/cart/items/{listingId}?quantity={quantity}
```

---

### Remove Item from Cart 🔒

```
DELETE /api/v1/cart/items/{listingId}
```

---

## Vouchers

**Base Path:** `/api/vouchers`

### Get Voucher by Code

```
GET /api/vouchers/{code}
```

**Response:**

```json
{
	"result": {
		"id": 1,
		"code": "SAVE10",
		"discountType": "PERCENTAGE",
		"discountValue": 10.0,
		"minOrderValue": 50.0,
		"description": "10% off on orders over $50",
		"validTo": "2024-12-31T23:59:59",
		"maxUsagePerUser": 1
	}
}
```

---

### Create Voucher 🔒 (Admin)

```
POST /api/vouchers
```

**Headers:** `Authorization: Bearer <token>` (Admin role required)

**Request Body:**

```json
{
	"code": "SAVE10",
	"discountType": "PERCENTAGE",
	"discountValue": 10.0,
	"minOrderValue": 50.0,
	"description": "10% off",
	"validTo": "2024-12-31T23:59:59",
	"maxUsagePerUser": 1
}
```

---

### Delete Voucher 🔒 (Admin)

```
DELETE /api/vouchers/{id}
```

---

## Shipping Addresses

**Base Path:** `/api/v1/shipping-addresses`

### Get All Addresses 🔒

```
GET /api/v1/shipping-addresses
```

**Response:**

```json
{
	"result": [
		{
			"id": 1,
			"fullName": "John Doe",
			"phoneNumber": "1234567890",
			"addressLine1": "123 Main St",
			"addressLine2": "Apt 4B",
			"city": "Ho Chi Minh City",
			"postalCode": "70000",
			"country": "Vietnam",
			"isDefault": true,
			"createdAt": "2024-01-01T12:00:00",
			"updatedAt": "2024-01-01T12:00:00"
		}
	]
}
```

---

### Get Address by ID 🔒

```
GET /api/v1/shipping-addresses/{addressId}
```

---

### Get Default Address 🔒

```
GET /api/v1/shipping-addresses/default
```

---

### Create Address 🔒

```
POST /api/v1/shipping-addresses
```

**Request Body:**

```json
{
	"fullName": "John Doe",
	"phoneNumber": "1234567890",
	"addressLine1": "123 Main St",
	"addressLine2": "Apt 4B",
	"city": "Ho Chi Minh City",
	"postalCode": "70000",
	"country": "Vietnam",
	"isDefault": false
}
```

---

### Update Address 🔒

```
PUT /api/v1/shipping-addresses/{addressId}
```

---

### Set Default Address 🔒

```
PATCH /api/v1/shipping-addresses/{addressId}/default
```

---

### Delete Address 🔒

```
DELETE /api/v1/shipping-addresses/{addressId}
```

---

## Roles

**Base Path:** `/roles`

### Get All Roles

```
GET /roles
```

---

### Create Role

```
POST /roles
```

---

## Enums Reference

### BookCondition

- `NEW`
- `LIKE_NEW`
- `VERY_GOOD`
- `GOOD`
- `ACCEPTABLE`

### ListingStatus

- `ACTIVE`
- `SOLD`
- `DELETED`
- `HIDDEN`

### DiscountType

- `PERCENTAGE`
- `FIXED`

---

## Authentication Notes

🔒 = Requires authentication

Include the JWT token in the Authorization header:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

---

## Live Swagger Documentation

When running the server locally, access interactive API docs at:

- **Swagger UI:** `http://localhost:8080/swagger-ui.html`
- **OpenAPI JSON:** `http://localhost:8080/v3/api-docs`
