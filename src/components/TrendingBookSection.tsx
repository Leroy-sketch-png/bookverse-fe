import TrendingBooks from '@/components/TrendingBooks'

/**
 * P5 #161: Clarified "Trending" with specific time frame.
 * "What people are looking at right now" → "Popular this week"
 */
const TrendingBookSection = () => {
	return (
		<section
			id='trending'
			className='px-4 md:px-6 flex flex-col md:gap-4 gap-3
            scroll-mt-24'
		>
			<div className='flex flex-col'>
				<h2 className='text-xl font-bold'>Trending This Week</h2>
				<p className='text-sm text-muted-foreground'>
					Most viewed books in the last 7 days
				</p>
			</div>

			<TrendingBooks />
		</section>
	)
}

export default TrendingBookSection
