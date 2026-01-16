import { Metadata } from 'next'
import { use } from 'react'
import SellerProfileClient from './components/SellerProfileClient'

type Props = {
	params: Promise<{ sellerId: string }>
}

// Server-side fetch for metadata generation
async function getSellerForMetadata(sellerId: string) {
	const baseUrl =
		process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:8080/api'
	try {
		// API uses /seller/{sellerSlug}/profile (singular, matches PublicSellerController)
		// sellerId here is actually the seller's username/slug from the URL
		const res = await fetch(`${baseUrl}/seller/${sellerId}/profile`, {
			next: { revalidate: 300 }, // Cache for 5 minutes
		})
		if (!res.ok) return null
		const data = await res.json()
		return data.result
	} catch {
		return null
	}
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { sellerId } = await params
	const seller = await getSellerForMetadata(sellerId)

	if (!seller) {
		return {
			title: 'Seller Not Found | Bookverse',
			description: 'The seller profile you are looking for could not be found.',
		}
	}

	const title = `${seller.displayName} - Book Seller | Bookverse`
	const description =
		seller.bio ||
		`Browse books from ${seller.displayName} on Bookverse. ${seller.stats?.totalSales || 0} sales, ${seller.stats?.averageRating?.toFixed(1) || '0.0'} rating.`

	return {
		title,
		description,
		openGraph: {
			title,
			description,
			type: 'profile',
			images: seller.avatarUrl
				? [
						{
							url: seller.avatarUrl,
							width: 400,
							height: 400,
							alt: `${seller.displayName}'s avatar`,
						},
					]
				: [],
			siteName: 'Bookverse',
		},
		twitter: {
			card: 'summary',
			title,
			description,
			images: seller.avatarUrl ? [seller.avatarUrl] : [],
		},
		robots: {
			index: true,
			follow: true,
		},
	}
}

export default function SellerProfilePage({ params }: Props) {
	const { sellerId } = use(params)
	return <SellerProfileClient sellerId={sellerId} />
}

