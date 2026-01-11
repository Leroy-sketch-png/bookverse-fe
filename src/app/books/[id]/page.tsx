import { Metadata } from 'next'
import BookDetailClient from './components/BookDetailClient'

interface BookDetailPageProps {
	params: Promise<{ id: string }>
}

// Fetch listing data server-side for metadata
async function getListingForMetadata(id: string) {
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

// Generate dynamic metadata for SEO
export async function generateMetadata({ params }: BookDetailPageProps): Promise<Metadata> {
	const { id } = await params
	const listing = await getListingForMetadata(id)
	
	if (!listing) {
		return {
			title: 'Book Details | Bookverse',
			description: 'Discover and buy books on Bookverse.',
		}
	}
	
	const authorNames = listing.book?.authors?.map((a: { name: string }) => a.name).join(', ') || 'Unknown Author'
	const description = listing.book?.description?.slice(0, 160) || 
		`Buy "${listing.book?.title}" by ${authorNames} on Bookverse.`
	
	return {
		title: `${listing.book?.title} by ${authorNames} | Bookverse`,
		description,
		openGraph: {
			title: `${listing.book?.title} | Bookverse`,
			description,
			images: listing.book?.coverImage ? [{ url: listing.book.coverImage }] : [],
			type: 'website',
		},
		twitter: {
			card: 'summary_large_image',
			title: `${listing.book?.title} | Bookverse`,
			description,
			images: listing.book?.coverImage ? [listing.book.coverImage] : [],
		},
	}
}

export default async function BookDetailPage({ params }: BookDetailPageProps) {
	const { id } = await params
	return <BookDetailClient id={id} />
}
