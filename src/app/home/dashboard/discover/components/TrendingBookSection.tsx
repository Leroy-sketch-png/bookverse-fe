import TrendingBooks from '@/components/TrendingBooks'

const TrendingBookSection = () => {
	return (
		<section
			id='trending'
			className='px-4 md:px-6 flex flex-col md:gap-4 gap-3
            scroll-mt-24'
		>
			<div className='flex flex-col'>
				<h2 className='text-xl font-bold'>Trending Books</h2>
				<p className='text-sm text-muted-foreground'>
					What people are looking at right now
				</p>
			</div>

			<TrendingBooks />
		</section>
	)
}

export default TrendingBookSection
