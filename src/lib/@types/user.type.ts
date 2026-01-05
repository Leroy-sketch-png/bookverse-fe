import { AccountTypeEnum } from '@/lib/enums'

export type User = {
	id: number
	userId: number
	displayName: string
	fullName: string
	phoneNumber?: string
	avatarUrl?: string
	coverImageUrl?: string
	bio?: string
	location: string
	accountType: string
	ratingAvg?: number
	ratingCount?: number
	preferences: string
	isProSeller?: boolean
	responseTime?: string
	fulfillmentRate?: number
	sellerSince?: string
	createdAt?: string
	updatedAt?: string
	version?: number
}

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
