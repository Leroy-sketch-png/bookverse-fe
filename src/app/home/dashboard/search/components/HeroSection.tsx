'use client'

import Link from 'next/link'
import { Search, BookOpen, Star, Users, ShoppingBag } from 'lucide-react'
import Image from 'next/image'
import { usePublicStats } from '@/hooks/use-public-stats'

/**
 * Search Hero Section — The Gateway to Discovery
 * 
 * Design Philosophy:
 * - Bold, confident messaging
 * - Social proof with live stats
 * - Visual richness with book fan and floating elements
 */
const HeroSection = () => {
	const { stats } = usePublicStats()

	return (
		<section
			className='relative overflow-hidden rounded bg-gradient-to-r 
		from-burgundy via-burgundy/80 to-copper px-6 py-10 md:px-10 md:py-14 text-white
		md:mt-0 mt-4'
		>
			{/* Background decoration */}
			<div className='absolute -top-16 -right-16 w-64 h-64 bg-white/10 rounded-full blur-3xl' />
			<div className='absolute -bottom-20 -left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl' />
			<div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl' />

			<div className='relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 items-center'>
				{/* LEFT */}
				<div className='max-w-xl'>
					{/* Badge */}
					<div className='inline-flex items-center gap-2 mb-4 px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full'>
						<Search className='w-4 h-4' />
						<span className='text-sm font-medium'>Discover Your Next Read</span>
					</div>

					{/* Title */}
					<h1 className='text-3xl md:text-5xl font-bold leading-tight'>
						Every book has
						<br />
						<span className='bg-clip-text text-transparent bg-gradient-to-r from-yellow-200 via-pink-200 to-white'>
							a story waiting
						</span>
					</h1>

					{/* Description */}
					<p className='mt-4 text-lg text-white/90 max-w-md'>
						Search by title, author, ISBN, or browse categories. 
						Find rare editions, best sellers, and hidden gems.
					</p>

					{/* Mini stats */}
					{stats && (
						<div className='mt-6 flex flex-wrap gap-4'>
							<MiniStat 
								icon={BookOpen} 
								value={formatNumber(stats.totalBooks)} 
								label='Books' 
							/>
							<MiniStat 
								icon={Users} 
								value={formatNumber(stats.totalSellers)} 
								label='Sellers' 
							/>
							<MiniStat 
								icon={Star} 
								value={stats.avgRating.toFixed(1)} 
								label='Rating' 
							/>
						</div>
					)}

					{/* Actions */}
					<div className='mt-8 flex flex-wrap gap-3'>
						<button
						className='inline-flex items-center gap-2 rounded-sm bg-white text-burgundy px-6 py-3 font-semibold hover:bg-white/90 transition shadow-literary hover:shadow-literary-lg cursor-pointer'
							onClick={() => {
								const section = document.getElementById('intro-section')
								if (section) {
									const yOffset = -80
									const y =
										section.getBoundingClientRect().top +
										window.pageYOffset +
										yOffset
									window.scrollTo({ top: y, behavior: 'smooth' })
								}
							}}
						>
							<Search size={18} />
							Start Searching
						</button>

						<Link
							href='/home/dashboard'
							className='inline-flex items-center gap-2 rounded-sm 
							border-2 border-white/30 px-6 py-3 font-semibold 
							hover:bg-white/10 transition'
						>
							<BookOpen size={18} />
							Browse Home
						</Link>
					</div>
				</div>

				{/* RIGHT */}
				<div className='hidden md:flex justify-end relative'>
					{/* Glow */}
					<div className='absolute inset-0 bg-white/20 blur-3xl rounded-full scale-110' />

					{/* Book stack - fan out */}
					<div className='relative flex items-end gap-6'>
						{[
							'/images/books/it/clean-code.jpg',
							'/images/books/non-fiction/black-swan.png',
							'/images/books/science/brief-history.png',
						].map((src, i) => (
							<div
								key={i}
								className={`relative w-28 h-40 rounded overflow-hidden shadow-literary-lg transform transition-transform hover:scale-105
								${i === 0 ? '-rotate-6 -translate-y-2' : ''}
								${i === 1 ? 'translate-y-0 z-10 scale-110' : ''}
								${i === 2 ? 'rotate-6 -translate-y-2' : ''}`}
							>
								<Image
									src={src}
									alt='Book preview'
									fill
									sizes='112px'
									className='select-none object-cover'
								/>
							</div>
						))}

						{/* Floating search icon */}
						<div className='absolute -top-6 -right-6 bg-gradient-to-br from-yellow-400 to-orange-500 text-white p-4 rounded shadow-literary-lg animate-bounce'>
							<Search className='w-6 h-6' />
						</div>
					</div>
				</div>
			</div>
		</section>
	)
}

/**
 * Mini stat badge for hero section
 */
function MiniStat({ icon: Icon, value, label }: { icon: React.ElementType; value: string; label: string }) {
	return (
		<div className='flex items-center gap-2 px-3 py-1.5 bg-white/10 backdrop-blur-sm rounded-lg'>
			<Icon className='w-4 h-4 text-white/80' />
			<span className='font-bold'>{value}</span>
			<span className='text-white/70 text-sm'>{label}</span>
		</div>
	)
}

/**
 * Format large numbers with K/M suffix
 */
function formatNumber(num: number): string {
	if (num >= 1000000) {
		return (num / 1000000).toFixed(1) + 'M'
	}
	if (num >= 1000) {
		return (num / 1000).toFixed(1) + 'K'
	}
	return num.toLocaleString()
}

export default HeroSection
