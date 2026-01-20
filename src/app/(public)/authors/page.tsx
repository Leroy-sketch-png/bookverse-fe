'use client'

import { useState, useMemo } from 'react'
import { useAuthors, useSearchAuthors } from '@/hooks/use-authors'
import routes from '@/configs/routes'
import { BookOpen, Search, Users } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Input } from '@/components/ui/input'
import { useDebounce } from '@/hooks/use-debounce'
import { cn } from '@/lib/utils'
import type { Author } from '@/lib/@types/author.type'

/**
 * Authors Browse Page
 * Displays all authors with search functionality
 * Previously missing — only detail page existed (lazy implementation)
 */
export default function AuthorsPage() {
	const [searchQuery, setSearchQuery] = useState('')
	const debouncedQuery = useDebounce(searchQuery, 300)

	// Use search if query exists, otherwise get all
	const { authors: allAuthors, loading: allLoading } = useAuthors(!debouncedQuery)
	const { authors: searchResults, loading: searchLoading } = useSearchAuthors(debouncedQuery, !!debouncedQuery)

	const authors = debouncedQuery ? searchResults : allAuthors
	const isLoading = debouncedQuery ? searchLoading : allLoading

	// Group authors by first letter for alphabetical navigation
	const groupedAuthors = useMemo(() => {
		const groups: Record<string, Author[]> = {}
		authors.forEach((author) => {
			const firstLetter = author.name.charAt(0).toUpperCase()
			if (!groups[firstLetter]) {
				groups[firstLetter] = []
			}
			groups[firstLetter].push(author)
		})
		// Sort keys alphabetically
		return Object.keys(groups)
			.sort()
			.reduce((acc, key) => {
				acc[key] = groups[key].sort((a, b) => a.name.localeCompare(b.name))
				return acc
			}, {} as Record<string, Author[]>)
	}, [authors])

	const letters = Object.keys(groupedAuthors)

	return (
		<main className='min-h-screen bg-parchment'>
			{/* Hero Section */}
			<section className='bg-gradient-to-br from-walnut/10 to-linen py-12'>
				<div className='container mx-auto px-4'>
					<div className='flex items-center gap-3 mb-4'>
						<Users className='w-8 h-8 text-walnut' />
						<h1 className='text-3xl md:text-4xl font-bold text-charcoal'>
							Browse Authors
						</h1>
					</div>
					<p className='text-walnut/80 max-w-2xl mb-8'>
						Discover talented writers and explore their complete works. 
						From bestselling novelists to emerging voices in literature.
					</p>

					{/* Search */}
					<div className='relative max-w-md'>
						<Search className='absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground' />
						<Input
							type='text'
							placeholder='Search authors by name...'
							value={searchQuery}
							onChange={(e) => setSearchQuery(e.target.value)}
							className='pl-10 bg-white border-walnut/20'
						/>
					</div>
				</div>
			</section>

			{/* Alphabet Navigation */}
			{!debouncedQuery && letters.length > 0 && (
				<nav className='sticky top-16 z-10 bg-parchment/95 backdrop-blur border-b border-walnut/10 py-2'>
					<div className='container mx-auto px-4'>
						<div className='flex flex-wrap gap-1'>
							{letters.map((letter) => (
								<a
									key={letter}
									href={`#letter-${letter}`}
									className='px-3 py-1 text-sm font-medium text-walnut hover:bg-walnut/10 rounded transition-colors'
								>
									{letter}
								</a>
							))}
						</div>
					</div>
				</nav>
			)}

			{/* Authors Grid */}
			<section className='container mx-auto px-4 py-8'>
				{isLoading ? (
					<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'>
						{Array.from({ length: 10 }).map((_, i) => (
							<AuthorCardSkeleton key={i} />
						))}
					</div>
				) : authors.length === 0 ? (
					<div className='text-center py-16'>
						<Users className='w-16 h-16 mx-auto text-walnut/30 mb-4' />
						<h2 className='text-xl font-semibold text-charcoal mb-2'>
							{debouncedQuery ? 'No authors found' : 'No authors yet'}
						</h2>
						<p className='text-walnut/70'>
							{debouncedQuery
								? `We couldn't find any authors matching "${debouncedQuery}"`
								: 'Check back later for new authors'}
						</p>
					</div>
				) : debouncedQuery ? (
					// Flat list for search results
					<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'>
						{authors.map((author) => (
							<AuthorCard key={author.id} author={author} />
						))}
					</div>
				) : (
					// Grouped by letter for browsing
					<div className='space-y-10'>
						{letters.map((letter) => (
							<div key={letter} id={`letter-${letter}`} className='scroll-mt-32'>
								<h2 className='text-2xl font-bold text-charcoal mb-4 border-b border-walnut/20 pb-2'>
									{letter}
								</h2>
								<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'>
									{groupedAuthors[letter].map((author) => (
										<AuthorCard key={author.id} author={author} />
									))}
								</div>
							</div>
						))}
					</div>
				)}
			</section>
		</main>
	)
}

function AuthorCard({ author }: { author: Author }) {
	const avatarUrl =
		author.avatar ||
		`https://ui-avatars.com/api/?name=${encodeURIComponent(author.name)}&size=128&background=random`

	return (
		<Link
			href={routes.authors.detail(author.id)}
			className={cn(
				'group flex flex-col items-center p-6 bg-white rounded-lg border border-walnut/10 shadow-literary',
				'hover:shadow-literary-lg hover:border-walnut/30 transition-literary'
			)}
		>
			<div className='relative w-24 h-24 rounded-full overflow-hidden mb-4 ring-2 ring-walnut/10 group-hover:ring-walnut/30 transition-all'>
				<Image
					src={avatarUrl}
					alt={author.name}
					fill
					className='object-cover'
					sizes='96px'
				/>
			</div>
			<h3 className='font-semibold text-charcoal text-center group-hover:text-walnut transition-colors'>
				{author.name}
			</h3>
			{author.mainGenre && (
				<p className='text-sm text-walnut/70 mt-1'>{author.mainGenre}</p>
			)}
			<div className='flex items-center gap-1 mt-2 text-sm text-muted-foreground'>
				<BookOpen className='w-4 h-4' />
				<span>{author.booksCount} books</span>
			</div>
			{author.nationality && (
				<span className='text-xs text-walnut/50 mt-1'>{author.nationality}</span>
			)}
		</Link>
	)
}

function AuthorCardSkeleton() {
	return (
		<div className='flex flex-col items-center p-6 bg-white rounded-lg border border-walnut/10 animate-pulse shadow-literary'>
			<div className='w-24 h-24 rounded-full bg-linen mb-4' />
			<div className='h-5 w-32 bg-linen rounded mb-2' />
			<div className='h-4 w-20 bg-parchment rounded mb-2' />
			<div className='h-4 w-16 bg-parchment rounded' />
		</div>
	)
}
