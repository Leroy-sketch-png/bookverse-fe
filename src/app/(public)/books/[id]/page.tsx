import { Metadata } from 'next'
import BookDetailClient from './components/BookDetailClient'

interface BookDetailPageProps {
	params: Promise<{ id: string }>
}

// Fetch BOOK data server-side for metadata (MARKETPLACE: book with all listings)
async function getBookForMetadata(id: string) {
	try {
		const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080/api'
		const res = await fetch(`${baseUrl}/books/${id}`, {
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
	const book = await getBookForMetadata(id)
	
	if (!book) {
		return {
			title: 'Book Details | Bookverse',
			description: 'Discover and buy books on Bookverse.',
		}
	}
	
	const authorNames = book.authors?.map((a: { name: string }) => a.name).join(', ') || 'Unknown Author'
	const description = book.description?.slice(0, 160) || 
		`Buy "${book.title}" by ${authorNames} on Bookverse.`
	
	// MARKETPLACE: Show price range in metadata (VND formatted)
	const priceInfo = book.priceRange 
		? `from ${book.priceRange.min.toLocaleString()} VND` 
		: ''
	const sellerCount = book.totalListings || 0
	const marketplaceInfo = sellerCount > 0 
		? `${sellerCount} seller${sellerCount !== 1 ? 's' : ''} ${priceInfo}`
		: 'No sellers yet'
	
	return {
		title: `${book.title} by ${authorNames} | Bookverse`,
		description: `${description} ${marketplaceInfo}`,
		openGraph: {
			title: `${book.title} | Bookverse`,
			description: `${description} ${marketplaceInfo}`,
			images: book.coverImage ? [{ url: book.coverImage }] : [],
			type: 'website',
		},
		twitter: {
			card: 'summary_large_image',
			title: `${book.title} | Bookverse`,
			description: `${description} ${marketplaceInfo}`,
			images: book.coverImage ? [book.coverImage] : [],
		},
	}
}

export default async function BookDetailPage({ params }: BookDetailPageProps) {
	const { id } = await params
	return <BookDetailClient id={id} />
}
