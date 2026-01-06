/**
 * Collection types (Vision 2.0)
 */

import { Listing } from './listing.type'

export interface Collection {
	id: number
	title: string
	description: string
	listings: Listing[]
	totalItems: number
}
