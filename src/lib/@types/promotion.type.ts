export type PromotionStatus = 'active' | 'scheduled' | 'expired' | 'paused'

export type Promotion = {
	id: string
	name: string
	discountPercentage: number
	startDate: string // ISO date string
	endDate: string // ISO date string
	status: PromotionStatus
	appliedBooks: string[] // Book listing IDs
	createdAt: string
	updatedAt: string
	totalRevenue?: number
	itemsSold?: number
}

export type CreatePromotionDto = {
	name: string
	discountPercentage: number
	startDate: string
	endDate: string
	appliedBooks: string[]
}

export type UpdatePromotionDto = Partial<CreatePromotionDto> & {
	status?: PromotionStatus
}

export type PromotionResponse = {
	code: number
	message: string
	result: Promotion
}

export type PromotionsListResponse = {
	code: number
	message: string
	result: Promotion[]
}
