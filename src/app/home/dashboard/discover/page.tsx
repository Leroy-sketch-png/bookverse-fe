import CuratedCollectionsSection from '@/app/home/dashboard/discover/components/CurratedCollectionsSection'
import HeroSection from '@/app/home/dashboard/discover/components/HeroSection'
import NewReleasesSection from '@/app/home/dashboard/discover/components/NewReleasesSection'
import TrendingBookSection from '@/app/home/dashboard/discover/components/TrendingBookSection'

const DiscoverPage = () => {
	return (
		<main className='space-y-12 md:py-6 py-4'>
			<HeroSection />
			<TrendingBookSection />
			<CuratedCollectionsSection />
			<NewReleasesSection />
		</main>
	)
}

export default DiscoverPage
