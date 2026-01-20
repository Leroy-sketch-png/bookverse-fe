'use client'

import { useAuthors } from '@/hooks/use-authors'
import routes from '@/configs/routes'
import { BookOpen } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import { designTokens } from '@/lib/design-tokens'

/**
 * PopularAuthors — Featured Authors Section for Dashboard
 * 
 * Shows top authors sorted by book count.
 * Previously missing from dashboard (#413 in audit).
 * 
 * "I want more Haruki Murakami" is a primary use case that had NO pathway.
 */
export default function PopularAuthors() {
	const { authors, loading, error } = useAuthors()

	// Don't render if no authors or loading
	if (loading) {
		return (
			<div className='flex gap-4 overflow-x-auto pb-2 scrollbar-hide'>
				{Array.from({ length: 6 }).map((_, i) => (
					<div key={i} className='flex-shrink-0 animate-pulse'>
						<div className='w-20 h-20 rounded-full bg-linen mb-2' />
						<div className='w-16 h-3 bg-linen rounded mx-auto' />
					</div>
				))}
			</div>
		)
	}

	if (error || !authors.length) {
		return null // VANISH pattern for optional section
	}

	// Sort by books count and take top 8
	const topAuthors = [...authors]
		.sort((a, b) => (b.booksCount || 0) - (a.booksCount || 0))
		.slice(0, 8)

	return (
		<div className='flex gap-6 overflow-x-auto pb-2 scrollbar-hide'>
			{topAuthors.map((author) => {
				const avatarUrl =
					author.avatar ||
					`https://ui-avatars.com/api/?name=${encodeURIComponent(author.name)}&size=80&background=random`

				return (
					<Link
						key={author.id}
						href={routes.authors.detail(author.id)}
						className={cn(
							'flex-shrink-0 flex flex-col items-center group',
							'w-24 text-center transition-transform hover:scale-105'
						)}
					>
						<div className='relative w-20 h-20 mb-2 p-0.5 rounded-full'>
							<div className='w-full h-full rounded-full overflow-hidden ring-2 ring-transparent group-hover:ring-walnut/30 transition-all'>
								<Image
									src={avatarUrl}
									alt={author.name}
									fill
									className='object-cover'
									sizes='80px'
								/>
							</div>
						</div>
						<span 
							className='text-sm font-medium line-clamp-1'
							style={{ color: designTokens.colors.text.primary }}
						>
							{author.name}
						</span>
						<span className='flex items-center gap-1 text-xs text-muted-foreground'>
							<BookOpen className='w-3 h-3' />
							{author.booksCount}
						</span>
					</Link>
				)
			})}
		</div>
	)
}
