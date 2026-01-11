'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import { Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/navigation'

import { useNewRelease } from '@/hooks/use-new-release'
import ListingCard from '@/components/ListingCard'

const NewReleasesSection = () => {
	const prevRef = useRef<HTMLButtonElement>(null)
	const nextRef = useRef<HTMLButtonElement>(null)
	const { listings, loading } = useNewRelease(true)

	return (
		<section className='relative px-4 md:px-6 flex flex-col gap-4 mb-8'>
			{/* Header */}
			<div className='flex items-center justify-between'>
				<div>
					<h2 className='text-xl font-semibold'>New Releases</h2>
					<p className='text-sm text-muted-foreground'>
						Fresh titles just arrived
					</p>
				</div>

				<div
					className='
		absolute -bottom-9 z-10 flex items-center gap-2
		left-1/2 -translate-x-1/2
		md:left-auto md:right-0 md:translate-x-0
	'
				>
					<button
						ref={prevRef}
						className='bg-white border border-gray-200 shadow-md rounded-full p-2 hover:bg-gray-100 transition'
					>
						<ChevronLeft className='w-5 h-5 text-gray-600' />
					</button>

					<button
						ref={nextRef}
						className='bg-white border border-gray-200 shadow-md rounded-full p-2 hover:bg-gray-100 transition'
					>
						<ChevronRight className='w-5 h-5 text-gray-600' />
					</button>
				</div>
			</div>

			{/* Swiper */}
			<Swiper
				modules={[Navigation]}
				spaceBetween={20}
				slidesPerView={1}
				loop={listings.length >= 5} // Only enable loop when we have enough slides
				breakpoints={{
					0: { slidesPerView: 1 },
					480: { slidesPerView: 2 },
					768: { slidesPerView: 3 },
					1024: { slidesPerView: 4 },
					1280: { slidesPerView: 5 },
				}}
				navigation={{
					prevEl: prevRef.current,
					nextEl: nextRef.current,
				}}
				onBeforeInit={swiper => {
					if (typeof swiper.params.navigation !== 'boolean') {
						// @ts-expect-error Swiper types don't account for ref assignment at init time
						swiper.params.navigation.prevEl = prevRef.current
						// @ts-expect-error Swiper types don't account for ref assignment at init time
						swiper.params.navigation.nextEl = nextRef.current
					}
					swiper.navigation.init()
					swiper.navigation.update()
				}}
				className='w-full'
			>
				{loading ? (
					<div className='text-center py-8 text-slate-500'>Loading...</div>
				) : listings.length === 0 ? (
					<div className='text-center py-8 text-slate-500'>No new releases yet</div>
				) : (
					listings.map(listing => (
						<SwiperSlide key={listing.id} className='pb-4'>
							<ListingCard listing={listing} />
						</SwiperSlide>
					))
				)}
			</Swiper>
		</section>
	)
}

export default NewReleasesSection
