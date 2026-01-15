'use client'

import { useRouter } from 'next/navigation'
import { useCategories } from '@/hooks/use-get-categories'
import { Skeleton } from '@/components/ui/skeleton'

// Default emoji map for categories without emoji
const categoryEmojis: Record<string, string> = {
	fiction: '📚',
	'non-fiction': '📖',
	science: '🔬',
	technology: '💻',
	business: '📈',
	'self-help': '🌟',
	history: '🏛️',
	biography: '👤',
	art: '🎨',
	children: '🧒',
	comics: '💬',
	fantasy: '🐉',
	mystery: '🔍',
	romance: '💕',
	thriller: '😱',
	programming: '👨‍💻',
	default: '📖',
}

const getEmoji = (slug: string, emoji: string | null): string => {
	if (emoji) return emoji
	return categoryEmojis[slug] || categoryEmojis.default
}

const CategoriesSection = () => {
	const router = useRouter()
	const { data: allCategories = [], isLoading } = useCategories()
	
	// Show top 6 featured or first 6 categories
	const categories = allCategories
		.filter(c => c.featured || !c.parentId) // Featured or top-level
		.slice(0, 6)

	const handleCategoryClick = (slug: string) => {
		router.push(`/home/dashboard/search?category=${slug}`)
	}

	return (
		<section
			id='categories'
			className='py-20 px-4 md:px-6 bg-ivory scroll-mt-16 md:scroll-mt-24'
		>
			<div className='max-w-6xl mx-auto'>
				{/* Header */}
				<div className='text-center mb-14'>
					<h2 className='text-3xl md:text-4xl font-bold text-charcoal mb-3'>
						Explore <span className='text-burgundy'>Categories</span>
					</h2>
					<p className='text-walnut max-w-2xl mx-auto'>
						Browse books by categories and find what fits your reading taste.
					</p>
				</div>

				{/* Grid */}
				<div className='grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6'>
					{isLoading ? (
						// Skeleton loading state
						Array.from({ length: 6 }).map((_, i) => (
							<div key={i} className='rounded border border-linen bg-parchment p-5'>
								<Skeleton className='w-10 h-10 mb-3' />
								<Skeleton className='h-5 w-24 mb-1' />
								<Skeleton className='h-4 w-32' />
							</div>
						))
					) : (
						categories.map(cat => (
							<button
								key={cat.id}
								onClick={() => handleCategoryClick(cat.slug)}
								className='group rounded border border-linen bg-parchment p-5 text-left
								hover:bg-ivory hover:shadow-literary hover:border-gold transition-all cursor-pointer'
							>
								<div className='text-3xl mb-3'>{getEmoji(cat.slug, cat.emoji)}</div>
								<h3 className='font-semibold text-charcoal mb-1 group-hover:text-burgundy transition-colors'>{cat.name}</h3>
								<p className='text-sm text-stone'>{cat.description || `Explore ${cat.name.toLowerCase()} books`}</p>
							</button>
						))
					)}
				</div>

				{/* CTA */}
				<div className='text-center mt-12'>
					<button
						className='text-burgundy font-medium hover:underline cursor-pointer'
						onClick={() => router.push('/home/dashboard/search')}
					>
						Explore all books →
					</button>
				</div>
			</div>
		</section>
	)
}

export default CategoriesSection
