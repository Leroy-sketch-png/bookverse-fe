import { Metadata } from 'next'
import ListingDetailClient from './components/ListingDetailClient'

interface PageProps {
	params: Promise<{ id: string }>
}

// Server-side fetch for SEO metadata
async function getListingForSEO(id: string) {
	try {
		const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080/api'
		const res = await fetch(`${baseUrl}/listings/${id}`, {
			next: { revalidate: 60 }, // Cache for 60 seconds
		})
		if (!res.ok) return null
		const data = await res.json()
		return data.result
	} catch {
		return null
	}
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
	const { id } = await params
	const listing = await getListingForSEO(id)
	
	if (!listing) {
		return {
			title: `Listing #${id} | BookVerse`,
			description: 'View this book listing on BookVerse marketplace.',
		}
	}
	
	const title = listing.book?.title || listing.title || `Listing #${id}`
	const condition = listing.condition?.replace('_', ' ').toLowerCase() || ''
	const price = listing.price ? `₫${listing.price.toLocaleString('vi-VN')}` : ''
	const seller = listing.seller?.name || listing.seller?.displayName || 'a seller'
	
	return {
		title: `${title} | BookVerse`,
		description: `${title} in ${condition} condition for ${price}. Sold by ${seller} on BookVerse marketplace.`,
		openGraph: {
			title: `${title} | BookVerse`,
			description: `${title} in ${condition} condition for ${price}`,
			images: listing.photos?.[0] ? [listing.photos[0]] : [],
		},
	}
}

export default async function ListingDetailPage({ params }: PageProps) {
	const { id } = await params
	const listingId = parseInt(id, 10)
	
	if (isNaN(listingId)) {
		return (
			<div className='container mx-auto px-4 py-16 text-center'>
				<h1 className='text-2xl font-bold text-charcoal mb-4'>Invalid Listing</h1>
				<p className='text-stone'>The listing ID is not valid.</p>
			</div>
		)
	}
	
	return <ListingDetailClient listingId={listingId} />
}
