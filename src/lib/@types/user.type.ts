import { AccountTypeEnum } from '@/lib/enums'

export type User = {
	id: number
	userId: number
	fullName: string
	displayName: string
	location: string
	accountType: string
	preferences: string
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
