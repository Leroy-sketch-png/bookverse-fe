import { Metadata } from 'next'
import ListingDetailClient from './components/ListingDetailClient'

interface PageProps {
	params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
	const { id } = await params
	
	// In production, fetch listing data for SEO
	// For now, use generic metadata
	return {
		title: `Listing #${id} | Bookverse`,
		description: 'View this seller\'s offer for this book on Bookverse marketplace.',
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
