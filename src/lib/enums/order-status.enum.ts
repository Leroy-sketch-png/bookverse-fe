/**
 * Order status enum aligned with Vision 2.0 (vision/API_CONTRACTS.md)
 * UPPERCASE format to match backend Java enums
 */
export enum OrderStatusEnum {
	PENDING = 'PENDING',       // Order placed, awaiting confirmation
	CONFIRMED = 'CONFIRMED',   // Seller confirmed, preparing
	PROCESSING = 'PROCESSING', // Being prepared for shipment
	SHIPPED = 'SHIPPED',       // Handed to carrier
	DELIVERED = 'DELIVERED',   // Received by buyer
	CANCELLED = 'CANCELLED',   // Cancelled by buyer/seller
	REFUNDED = 'REFUNDED',     // Payment refunded
}

export type OrderStatus = `${OrderStatusEnum}`
