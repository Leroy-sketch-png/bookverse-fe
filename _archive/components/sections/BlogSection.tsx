import { useRouter } from 'next/navigation'

const blogPosts = [
	{
		id: 1,
		title: 'Build a Consistent Reading Habit',
		excerpt: 'Simple strategies to help you read more every day.',
		date: 'Mar 15, 2024',
	},
	{
		id: 2,
		title: 'Digital vs Print: What Readers Prefer',
		excerpt: 'Exploring modern reading habits in the digital age.',
		date: 'Mar 12, 2024',
	},
	{
		id: 3,
		title: '10 Must-Read Books for Entrepreneurs',
		excerpt: 'A curated list for founders and business leaders.',
		date: 'Mar 10, 2024',
	},
]

const BlogSection = () => {
	const router = useRouter()
	return (
		<section
			id='blog'
			className='py-20 px-4 md:px-6 bg-gray-50 scroll-mt-16 md:scroll-mt-24'
		>
			<div className='max-w-6xl mx-auto'>
				{/* Header */}
				<div className='text-center mb-14'>
					<h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-3'>
						From Our <span className='text-indigo-600'>Blog</span>
					</h2>
					<p className='text-gray-600 max-w-2xl mx-auto'>
						Reading tips, book lists, and insights from BookVerse.
					</p>
				</div>

				{/* Blog grid */}
				<div className='grid md:grid-cols-3 gap-6'>
					{blogPosts.map(post => (
						<article
							key={post.id}
							className='bg-white rounded-xl border p-6
							hover:shadow-sm transition cursor-pointer'
						>
							<div className='text-sm text-gray-500 mb-2'>{post.date}</div>
							<h3 className='text-lg font-semibold text-gray-900 mb-2'>
								{post.title}
							</h3>
							<p className='text-gray-600 text-sm'>{post.excerpt}</p>
						</article>
					))}
				</div>

				{/* CTA */}
				<div className='text-center mt-12'>
					<button
						className='text-indigo-600 font-medium hover:underline cursor-pointer'
						onClick={() => router.push('/blogs')}
					>
						Read more articles →
					</button>
				</div>
			</div>
		</section>
	)
}

export default BlogSection
