/**
 * Application status enum - for PRO seller applications.
 * Matches backend: ApplicationStatus.java
 */

export enum ApplicationStatusEnum {
	PENDING = 'PENDING',
	APPROVED = 'APPROVED',
	REJECTED = 'REJECTED',
}

export type ApplicationStatus = `${ApplicationStatusEnum}`
