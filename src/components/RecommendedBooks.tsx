'use client'

import { useRecommendedBooks } from '@/hooks/use-recommend-books'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import { Navigation, Autoplay } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import ListingCard from '@/components/ListingCard'
import 'swiper/css'
import 'swiper/css/navigation'

const RecommendedBooks = () => {
	const { loading, listings } = useRecommendedBooks(true)

	const prevRef = useRef<HTMLButtonElement>(null)
	const nextRef = useRef<HTMLButtonElement>(null)

	if (loading) {
		return <div className='h-40 rounded-xl bg-slate-100 animate-pulse' />
	}

	if (!listings || listings.length === 0) return null

	return (
		<section className='relative space-y-4 mt-12 md:mb-4 mb-10'>
			{/* Header */}
			<div className='flex md:items-end md:justify-between gap-4 md:flex-row flex-col'>
				<div className='relative'>
					<h2 className='text-xl font-bold text-slate-800 tracking-tight'>
						Recommended for You
					</h2>
					<p className='mt-1 text-sm text-slate-500'>
						Books you might enjoy
					</p>
				</div>
			</div>

			{/* Navigation */}
			<div
				className='
		absolute -bottom-12 z-10 flex items-center gap-2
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

			<Swiper
				modules={[Navigation, Autoplay]}
				spaceBetween={16}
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
				autoplay={{
					delay: 4000,
					disableOnInteraction: false,
				}}
				onBeforeInit={swiper => {
					if (typeof swiper.params.navigation !== 'boolean') {
						// eslint-disable-next-line @typescript-eslint/ban-ts-comment
						// @ts-expect-error
						swiper.params.navigation.prevEl = prevRef.current
						// eslint-disable-next-line @typescript-eslint/ban-ts-comment
						// @ts-expect-error
						swiper.params.navigation.nextEl = nextRef.current
					}
					swiper.navigation.init()
					swiper.navigation.update()
				}}
			>
				{listings.map(listing => (
					<SwiperSlide key={listing.id} className='pb-4'>
						<ListingCard listing={listing} />
					</SwiperSlide>
				))}
			</Swiper>
		</section>
	)
}

export default RecommendedBooks
