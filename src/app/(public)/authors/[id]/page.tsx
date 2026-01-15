'use client'

import { useAuthor } from '@/hooks/use-authors'
import { useListings } from '@/hooks/use-listings'
import routes from '@/configs/routes'
import { formatCurrency } from '@/lib/utils'
import { ArrowLeft, Award, BookOpen, Calendar, Globe, MapPin, User } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { use } from 'react'

interface AuthorDetailPageProps {
	params: Promise<{ id: string }>
}

const AuthorDetailPage = ({ params }: AuthorDetailPageProps) => {
	const { id } = use(params)
	const { author, loading: authorLoading, error } = useAuthor(id)
	
	// Get books by this author using authorId filter (not text search)
	const { listings: books, isLoading: booksLoading } = useListings({
		authorId: author?.id,
		size: 20,
	})

	if (authorLoading) {
		return (
			<main className='min-h-screen bg-parchment'>
				<div className='container mx-auto px-4 py-8'>
					<div className='animate-pulse'>
						<div className='h-6 w-32 bg-linen rounded mb-8' />
						<div className='flex flex-col md:flex-row gap-8'>
							<div className='w-48 h-48 bg-linen rounded-full' />
							<div className='flex-1 space-y-4'>
								<div className='h-8 w-64 bg-linen rounded' />
								<div className='h-4 w-48 bg-parchment rounded' />
								<div className='h-24 bg-parchment rounded' />
							</div>
						</div>
					</div>
				</div>
			</main>
		)
	}

	if (error || !author) {
		notFound()
	}

	const avatarUrl = author.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(author.name)}&size=256&background=random`

	return (
		<main className='min-h-screen bg-parchment'>
			<div className='container mx-auto px-4 py-8'>
				{/* Back Link - uses browser history since /authors doesn't exist */}
				<button
					onClick={() => window.history.back()}
					className='inline-flex items-center gap-2 text-walnut hover:text-charcoal mb-8'
				>
					<ArrowLeft className='w-4 h-4' />
					Back
				</button>

				{/* Author Header */}
				<div className='bg-white rounded shadow-literary p-8 mb-8'>
					<div className='flex flex-col md:flex-row gap-8'>
						{/* Avatar */}
						<div className='flex-shrink-0'>
							<div className='relative w-48 h-48 rounded-full overflow-hidden border-4 border-linen'>
								<Image
									src={avatarUrl}
									alt={author.name}
									fill
									className='object-cover'
									priority
								/>
							</div>
						</div>

						{/* Info */}
						<div className='flex-1'>
							<h1 className='text-3xl font-bold text-charcoal mb-2'>
								{author.name}
							</h1>

							{author.mainGenre && (
								<p className='text-lg text-primary font-medium mb-4'>
									{author.mainGenre}
								</p>
							)}

							{/* Meta Info */}
							<div className='flex flex-wrap gap-4 text-sm text-walnut mb-4'>
								<div className='flex items-center gap-1.5'>
									<BookOpen className='w-4 h-4' />
									<span>{author.booksCount} books</span>
								</div>
								{author.nationality && (
									<div className='flex items-center gap-1.5'>
										<MapPin className='w-4 h-4' />
										<span>{author.nationality}</span>
									</div>
								)}
								{author.dob && (
									<div className='flex items-center gap-1.5'>
										<Calendar className='w-4 h-4' />
										<span>{new Date(author.dob).toLocaleDateString()}</span>
									</div>
								)}
								{author.website && (
									<a
										href={author.website}
										target='_blank'
										rel='noopener noreferrer'
										className='flex items-center gap-1.5 text-primary hover:underline'
									>
										<Globe className='w-4 h-4' />
										<span>Website</span>
									</a>
								)}
							</div>

							{/* Awards */}
							{author.awards && author.awards.length > 0 && (
								<div className='flex flex-wrap gap-2 mb-4'>
									{author.awards.map((award, i) => (
										<span
											key={i}
											className='inline-flex items-center gap-1 px-3 py-1 bg-gold/10 text-gold text-sm rounded-full'
										>
											<Award className='w-3.5 h-3.5' />
											{award}
										</span>
									))}
								</div>
							)}

							{/* Bio */}
							{author.bio && (
								<p className='text-walnut leading-relaxed'>
									{author.bio}
								</p>
							)}
						</div>
					</div>
				</div>

				{/* Books by Author */}
				<section>
					<h2 className='text-2xl font-bold text-charcoal mb-6'>
						Books by {author.name}
					</h2>

					{booksLoading ? (
						<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'>
							{Array.from({ length: 5 }).map((_, i) => (
								<div key={i} className='animate-pulse'>
									<div className='aspect-[2/3] bg-linen rounded-lg mb-2' />
									<div className='h-4 bg-linen rounded w-3/4' />
								</div>
							))}
						</div>
					) : books.length === 0 ? (
						<div className='text-center py-12 text-stone'>
							<BookOpen className='w-12 h-12 mx-auto mb-4 opacity-50' />
							<p>No books found for this author</p>
						</div>
					) : (
						<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'>
							{books.map((listing) => (
								<Link
									key={listing.id}
									href={routes.bookDetail(listing.id)}
									className='group'
								>
									<div className='relative aspect-[2/3] rounded-lg overflow-hidden bg-parchment mb-2 shadow-sm group-hover:shadow-md transition-shadow'>
										<Image
											src={listing.book.coverImage || '/images/placeholder-book.png'}
											alt={listing.book.title}
											fill
											className='object-cover group-hover:scale-105 transition-transform'
										/>
									</div>
									<h3 className='font-medium text-charcoal line-clamp-2 group-hover:text-primary transition-colors'>
										{listing.book.title}
									</h3>
									<p className='text-sm font-semibold text-burgundy mt-1'>
										{formatCurrency(listing.finalPrice)}
									</p>
								</Link>
							))}
						</div>
					)}
				</section>
			</div>
		</main>
	)
}

export default AuthorDetailPage
