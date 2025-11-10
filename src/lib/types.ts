import { AccountTypeEnum, RoleEnum } from '@/lib/enums'

export type SignInDto = {
	emailOrUsername: string
	password: string
}

export type SignUpDto = {
	email: string
	password: string
	username: string
}

export type SignInResponse = {
	code: number
	message: string
	result: {
		token: string
		authenticated: boolean
		lastLogin: Date
		user: {
			id: number
			username: string
			email: string
			enabled: boolean
			roles: {
				id: number
				name: RoleEnum
			}[]
		}
	}
}

export type User = {
	id: number
	userId: number
	fullName: string
	location: string
	accountType: string
	preferences: string
}

export type SignUpResponse = {
	code: number
	message: string
	result: string
}

export type VerifyOtpDto = {
	email: string
	otp: string
}

export type VerifyOtpResponse = {
	code: number
	message: string
	result: string
}

export type SendOtpDto = {
	email: string
}

export type SendOtpResponse = {
	code: number
	message: string
	result: string
}

export type SignInGoogleDto = {
	idToken: string
	accessToken?: string
	refreshToken?: string
}

export type SignInGoogleResponse = SignInResponse

export type RefreshTokenDto = {
	token: string
}

export type RefreshTokenResponse = SignInResponse

export type ChangePasswordDto = {
	email: string
	otp: string
	password: string
	confirmPassword: string
}

export type ChangePasswordResponse = SignInResponse

export type GetMeResponse = {
	code: number
	message: string
	result: User
}

export type SetupProfileDto = {
	fullName: string
	location: string
	accountType: AccountTypeEnum
	preferences: string
	phoneNumber: string
	bio?: string
}

export type SetupProfileResponse = GetMeResponse

export interface Book {
	id: string
	title: string
	price: number
	coverImage?: string
	author: string
	category?: string
}

export interface Pagination {
	total: number
	limit: number
	has_next: boolean
	page: number
}

export interface BooksResult {
	pagination: Pagination
	data: Book[]
}

export interface BooksResponse {
	code: number
	message: string
	result: BooksResult
}

export interface GetBooksParams {
	q?: string
	author_id?: string
	category_id?: string
	page?: number
	limit?: number
}

// Seller Types
export type SellerRegistrationDto = {
	shopName: string
	shopDescription: string
	returnPolicy: string
	shippingPolicy: string
	responseTime: string
}

export type SellerRegistrationResponse = {
	code: number
	message: string
	result: {
		id: number
		shopName: string
		status: string
	}
}

export type BookListingDto = {
	title: string
	author: string
	isbn?: string
	publisher: string
	publishYear: number
	category: string
	condition: string
	price: number
	stock: number
	description: string
	images: File[]
}

export type BookListing = {
	id: string
	sellerId: number
	title: string
	author: string
	isbn?: string
	publisher: string
	publishYear: number
	category: string
	condition: string
	price: number
	stock: number
	sold: number
	description: string
	images: string[]
	status: 'active' | 'out_of_stock' | 'draft'
	createdAt: Date
	updatedAt: Date
}

export type BookListingResponse = {
	code: number
	message: string
	result: BookListing
}

export type BookListingsResponse = {
	code: number
	message: string
	result: BookListing[]
}

export type SellerOrder = {
	id: string
	orderNumber: string
	status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
	buyerName: string
	buyerEmail: string
	shippingAddress: {
		street: string
		city: string
		state: string
		zipCode: string
	}
	books: Array<{
		listingId: string
		title: string
		image: string
		quantity: number
		price: number
	}>
	totalPrice: number
	trackingNumber?: string
	shippedAt?: Date
	createdAt: Date
	updatedAt: Date
}

export type SellerOrdersResponse = {
	code: number
	message: string
	result: SellerOrder[]
}

export type UpdateOrderStatusDto = {
	status: 'processing' | 'shipped'
	trackingNumber?: string
}

export type UpdateOrderStatusResponse = {
	code: number
	message: string
	result: SellerOrder
}
