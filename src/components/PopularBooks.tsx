'use client'

import ListingCard from '@/components/ListingCard'
import { usePopularBooks } from '@/hooks'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import 'swiper/css'
import 'swiper/css/navigation'
import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const PopularBooks = () => {
	const prevRef = useRef<HTMLButtonElement | null>(null)
	const nextRef = useRef<HTMLButtonElement | null>(null)
	const { listings, loading } = usePopularBooks(true)

	return (
		<section className='w-full relative md:mt-12 mt-6 md:mb-5 mb-16'>
			<div className='flex md:items-end md:justify-between md:mb-6 mb-4 gap-4 md:flex-row flex-col'>
				<div>
					<h2 className='text-xl font-bold text-slate-800 tracking-tight'>
						Popular Picks
					</h2>
					<p className='mt-1 text-sm text-slate-500'>
						Most loved and highly rated by readers
					</p>
				</div>
			</div>

			<div
				className='
					absolute -bottom-10 z-10 flex items-center gap-2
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
				spaceBetween={20}
				slidesPerView={1}
				pagination={{
					clickable: true,
					bulletClass: 'swiper-pagination-bullet bg-gray-300 opacity-70',
					bulletActiveClass: 'bg-blue-500 opacity-100',
					el: '',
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
				navigation={{
					prevEl: prevRef.current,
					nextEl: nextRef.current,
				}}
				autoplay={{
					delay: 3500,
					disableOnInteraction: false,
				}}
				loop={listings.length >= 5} // Only enable loop when we have enough slides
				breakpoints={{
					0: { slidesPerView: 1 },
					480: { slidesPerView: 2 },
					768: { slidesPerView: 3 },
					1024: { slidesPerView: 4 },
					1280: { slidesPerView: 5 },
				}}
				className='w-full'
			>
				{loading ? (
					<div className='text-center py-8 text-slate-500'>Loading...</div>
				) : listings.length === 0 ? (
					<div className='text-center py-8 text-slate-500'>No popular books yet</div>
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

export default PopularBooks
