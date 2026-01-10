/**
 * Report types for trust & safety.
 * Maps to backend ReportType enum.
 */
export type ReportType =
	| 'COUNTERFEIT'
	| 'FRAUD'
	| 'HARASSMENT'
	| 'SPAM'
	| 'INAPPROPRIATE_CONTENT'
	| 'POLICY_VIOLATION'
	| 'SAFETY_CONCERN'
	| 'WRONG_CATEGORY'
	| 'MISLEADING_INFO'
	| 'OTHER'

export type ReportEntityType = 'listing' | 'seller' | 'review'

/**
 * Request to create a report.
 */
export type CreateReportRequest = {
	entityType: ReportEntityType
	entityId: number
	reportType: ReportType
	description: string
	evidenceUrls?: string[]
	relatedOrderId?: number
}

/**
 * Response after submitting a report.
 */
export type ReportSubmittedResponse = {
	reportId: number
	status: string
	message: string
}

/**
 * Report type options for the UI.
 */
export const REPORT_TYPE_OPTIONS: { value: ReportType; label: string; description: string }[] = [
	{ value: 'COUNTERFEIT', label: 'Counterfeit Product', description: 'This appears to be a fake or pirated book' },
	{ value: 'FRAUD', label: 'Fraud/Scam', description: 'Seller is attempting to scam buyers' },
	{ value: 'MISLEADING_INFO', label: 'Misleading Information', description: 'Description or photos don\'t match the actual product' },
	{ value: 'WRONG_CATEGORY', label: 'Wrong Category', description: 'Listing is in the wrong category' },
	{ value: 'INAPPROPRIATE_CONTENT', label: 'Inappropriate Content', description: 'Contains offensive or prohibited content' },
	{ value: 'POLICY_VIOLATION', label: 'Policy Violation', description: 'Violates Bookverse seller policies' },
	{ value: 'SPAM', label: 'Spam', description: 'Duplicate or spam listing' },
	{ value: 'OTHER', label: 'Other', description: 'Other issue not listed above' },
]
