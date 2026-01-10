/**
 * Moderation Types - aligned with BE DTOs
 * Source: bookverse_be/src/.../dto/response/Moderation/*.java
 */

// ============ Enums ============

export type FlagStatus = 'PENDING' | 'REVIEWING' | 'RESOLVED' | 'DISMISSED'

export type FlagSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'

export type FlagType =
    | 'SPAM'
    | 'COUNTERFEIT'
    | 'PRICING'
    | 'INAPPROPRIATE'
    | 'POLICY_VIOLATION'

export type ReportStatus = 'OPEN' | 'INVESTIGATING' | 'RESOLVED' | 'CLOSED'

export type ReportType =
    | 'COUNTERFEIT'
    | 'FRAUD'
    | 'HARASSMENT'
    | 'SPAM'
    | 'OTHER'

export type ReportPriority = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'

export type DisputeStatus =
    | 'OPEN'
    | 'INVESTIGATING'
    | 'AWAITING_RESPONSE'
    | 'RESOLVED'
    | 'ESCALATED'

export type ModerationActionType =
    | 'APPROVE'
    | 'REQUEST_CHANGES'
    | 'REMOVE_LISTING'
    | 'BAN_LISTING'
    | 'WARN_USER'
    | 'SUSPEND_USER'
    | 'BAN_USER'
    | 'REFUND_ORDER'
    | 'DISMISS'

// ============ Summary ============

export type QueueStats = {
    pending: number
    reviewing: number
    critical: number
}

export type RecentAction = {
    type: string
    targetType: string
    targetId: number
    moderatorName: string
    timestamp: string
    description: string
}

export type ModerationSummary = {
    flaggedListings: QueueStats
    reports: QueueStats
    disputes: QueueStats
    recentActions: RecentAction[]
}

// ============ Flagged Listings ============

export type SellerSummary = {
    id: number
    name: string
    rating: number | null
    joinedAt: string
    listingCount: number
}

export type ListingSummary = {
    id: number
    title: string
    price: number
    imageUrl: string | null
    seller: SellerSummary
}

export type FlaggedListing = {
    id: number
    listing: ListingSummary
    flagType: FlagType
    flagReason: string
    confidenceScore: number
    severity: FlagSeverity
    status: FlagStatus
    reviewNote: string | null
    flaggedAt: string
    reviewedAt: string | null
}

// ============ User Reports ============

export type ReportHistory = {
    submitted: number
    valid: number
}

export type ReporterInfo = {
    id: number
    name: string
    reportHistory: ReportHistory
}

export type EntityProfile = {
    rating: number | null
    totalSales: number
    reportCount: number
}

export type ReportedEntityInfo = {
    type: 'seller' | 'listing' | 'user'
    id: number
    name: string
    profile: EntityProfile
}

export type RelatedOrderInfo = {
    id: number
    orderNumber: string
    date: string
}

export type UserReport = {
    id: number
    reporter: ReporterInfo
    reportedEntity: ReportedEntityInfo
    reportType: ReportType
    description: string
    evidenceUrls: string[]
    priority: ReportPriority
    status: ReportStatus
    relatedOrder: RelatedOrderInfo | null
    resolutionNote: string | null
    createdAt: string
    resolvedAt: string | null
}

// ============ Disputes ============

// Request type for filing a dispute (buyer-facing)
export type DisputeRequest = {
    orderId: number
    reason: string
    description: string
    disputedAmount?: number
    evidenceUrls?: string[]
}

export type OrderInfo = {
    id: number
    orderNumber: string
    total: number
    date: string
}

export type PartyInfo = {
    id: number
    name: string
    email: string
    rating: number | null
    disputeCount: number
}

export type Dispute = {
    id: number
    order: OrderInfo
    buyer: PartyInfo
    seller: PartyInfo
    reason: string
    description: string
    disputedAmount: number
    evidenceUrls: string[]
    status: DisputeStatus
    sellerResponse: string | null
    sellerRespondedAt: string | null
    resolution: string | null
    refundAmount: number | null
    createdAt: string
    resolvedAt: string | null
}

// ============ Request Types ============

export type ModerationActionRequest = {
    action: ModerationActionType
    note?: string
    reason?: string
    requiredChanges?: string[]
    suspensionDays?: number
    issueWarning?: boolean
    refundBuyer?: boolean
    notifyParties?: boolean
}

// ============ API Response Types ============

export type ModerationSummaryResponse = {
    code: number
    result: ModerationSummary
}

export type FlaggedListingResponse = {
    code: number
    result: FlaggedListing
}

export type FlaggedListingsPagedResponse = {
    code: number
    result: {
        data: FlaggedListing[]
        meta: {
            page: number
            totalPages: number
            totalItems: number
            limit: number
            hasNext: boolean
            hasPrev: boolean
        }
    }
}

export type UserReportResponse = {
    code: number
    result: UserReport
}

export type UserReportsPagedResponse = {
    code: number
    result: {
        data: UserReport[]
        meta: {
            page: number
            totalPages: number
            totalItems: number
            limit: number
            hasNext: boolean
            hasPrev: boolean
        }
    }
}

export type DisputeResponse = {
    code: number
    result: Dispute
}

export type DisputesPagedResponse = {
    code: number
    result: {
        data: Dispute[]
        meta: {
            page: number
            totalPages: number
            totalItems: number
            limit: number
            hasNext: boolean
            hasPrev: boolean
        }
    }
}

// ============ Filter Types ============

export type FlaggedListingsFilter = {
    status?: FlagStatus
    severity?: FlagSeverity
    flagType?: FlagType
    page?: number
    limit?: number
}

export type ReportsFilter = {
    status?: ReportStatus
    type?: ReportType
    priority?: ReportPriority
    page?: number
    limit?: number
}

export type DisputesFilter = {
    status?: DisputeStatus
    page?: number
    limit?: number
}
