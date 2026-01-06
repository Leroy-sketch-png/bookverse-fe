/**
 * Payment status enum aligned with Vision 2.0 (vision/API_CONTRACTS.md)
 */
export enum PaymentStatusEnum {
	PENDING = 'PENDING',     // Awaiting payment
	COMPLETED = 'COMPLETED', // Payment received
	FAILED = 'FAILED',       // Payment failed
	REFUNDED = 'REFUNDED',   // Payment refunded
}

export type PaymentStatus = `${PaymentStatusEnum}`
