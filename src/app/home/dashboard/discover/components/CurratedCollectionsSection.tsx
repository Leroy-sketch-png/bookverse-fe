import CuratedCollectionsSwiper from '@/app/home/dashboard/discover/components/CuratedCollectionsSwiper'

const CuratedCollectionsSection = () => {
	return (
		<section className='px-4 md:px-6 flex flex-col gap-4'>
			<div>
				<h2 className='text-xl font-semibold'>Curated Collections</h2>
				<p className='text-sm text-muted-foreground'>
					Hand-picked books worth exploring
				</p>
			</div>

			<CuratedCollectionsSwiper />
		</section>
	)
}

export default CuratedCollectionsSection
