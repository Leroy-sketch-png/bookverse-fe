'use client'

import { useAuthors } from '@/hooks/use-authors'
import routes from '@/configs/routes'
import { ArrowLeft, BookOpen, User } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

const AuthorsPage = () => {
	const { authors, loading, error } = useAuthors()

	if (loading) {
		return (
			<main className='min-h-screen bg-slate-50'>
				<div className='container mx-auto px-4 py-8'>
					<div className='animate-pulse space-y-6'>
						<div className='h-8 w-48 bg-slate-200 rounded' />
						<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'>
							{Array.from({ length: 10 }).map((_, i) => (
								<div key={i} className='bg-white rounded-xl p-4 shadow-sm'>
									<div className='aspect-square bg-slate-200 rounded-full mb-4' />
									<div className='h-5 bg-slate-200 rounded mb-2' />
									<div className='h-4 bg-slate-100 rounded w-2/3' />
								</div>
							))}
						</div>
					</div>
				</div>
			</main>
		)
	}

	if (error) {
		return (
			<main className='min-h-screen bg-slate-50 flex items-center justify-center'>
				<div className='text-center text-red-500'>
					<p>Failed to load authors</p>
					<p className='text-sm text-slate-500'>{String(error)}</p>
				</div>
			</main>
		)
	}

	return (
		<main className='min-h-screen bg-slate-50'>
			<div className='container mx-auto px-4 py-8'>
				{/* Header */}
				<div className='mb-8'>
					<Link
						href={routes.dashboard}
						className='inline-flex items-center gap-2 text-slate-600 hover:text-slate-900 mb-4'
					>
						<ArrowLeft className='w-4 h-4' />
						Back to shop
					</Link>
					<h1 className='text-3xl font-bold text-slate-900'>Authors</h1>
					<p className='text-slate-600 mt-2'>
						Discover books from {authors.length} authors in our collection
					</p>
				</div>

				{/* Authors Grid */}
				{authors.length === 0 ? (
					<div className='text-center py-16 text-slate-500'>
						<User className='w-12 h-12 mx-auto mb-4 opacity-50' />
						<p>No authors found</p>
					</div>
				) : (
					<div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6'>
						{authors.map((author) => (
							<Link
								key={author.id}
								href={routes.authors.detail(author.id)}
								className='group bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow'
							>
								{/* Avatar */}
								<div className='relative aspect-square mb-4 rounded-full overflow-hidden bg-slate-100'>
									{author.avatar ? (
										<Image
											src={author.avatar}
											alt={author.name}
											fill
											className='object-cover group-hover:scale-105 transition-transform'
										/>
									) : (
										<div className='absolute inset-0 flex items-center justify-center'>
											<User className='w-16 h-16 text-slate-300' />
										</div>
									)}
								</div>

								{/* Info */}
								<h3 className='font-semibold text-slate-900 text-center group-hover:text-primary transition-colors line-clamp-1'>
									{author.name}
								</h3>
								{author.mainGenre && (
									<p className='text-sm text-slate-500 text-center mt-1 line-clamp-1'>
										{author.mainGenre}
									</p>
								)}
								<div className='flex items-center justify-center gap-1 mt-2 text-sm text-slate-600'>
									<BookOpen className='w-3.5 h-3.5' />
									<span>{author.booksCount} books</span>
								</div>
							</Link>
						))}
					</div>
				)}
			</div>
		</main>
	)
}

export default AuthorsPage
