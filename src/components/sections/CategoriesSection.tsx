'use client'

import { useRouter } from 'next/navigation'

const categories = [
	{ name: 'Fiction', icon: '📚', desc: 'Stories & imagination' },
	{ name: 'Non-fiction', icon: '📖', desc: 'Real stories & knowledge' },
	{ name: 'Science', icon: '🔬', desc: 'Discover the world' },
	{ name: 'Technology', icon: '💻', desc: 'Digital & innovation' },
	{ name: 'Business', icon: '📈', desc: 'Leadership & growth' },
	{ name: 'Self-Help', icon: '🌟', desc: 'Personal development' },
]

const CategoriesSection = () => {
	const router = useRouter()

	return (
		<section
			id='categories'
			className='py-20 px-4 md:px-6 bg-white scroll-mt-16 md:scroll-mt-24'
		>
			<div className='max-w-6xl mx-auto'>
				{/* Header */}
				<div className='text-center mb-14'>
					<h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-3'>
						Explore <span className='text-indigo-600'>Categories</span>
					</h2>
					<p className='text-gray-600 max-w-2xl mx-auto'>
						Browse books by categories and find what fits your reading taste.
					</p>
				</div>

				{/* Grid */}
				<div className='grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6'>
					{categories.map(cat => (
						<div
							key={cat.name}
							className='group rounded-xl border bg-gray-50 p-5
							hover:bg-white hover:shadow-sm transition cursor-pointer'
						>
							<div className='text-3xl mb-3'>{cat.icon}</div>
							<h3 className='font-semibold text-gray-900 mb-1'>{cat.name}</h3>
							<p className='text-sm text-gray-500'>{cat.desc}</p>
						</div>
					))}
				</div>

				{/* CTA */}
				<div className='text-center mt-12'>
					<button
						className='text-indigo-600 font-medium hover:underline cursor-pointer'
						onClick={() => router.push('/home/dashboard/categories')}
					>
						View all categories →
					</button>
				</div>
			</div>
		</section>
	)
}

export default CategoriesSection
