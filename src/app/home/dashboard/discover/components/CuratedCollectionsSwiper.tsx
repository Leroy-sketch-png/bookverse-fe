'use client'

import { curatedCollections } from '@/app/home/dashboard/discover/data/collections'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'
import { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Autoplay } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'

const CuratedCollectionsSwiper = () => {
	const prevRef = useRef<HTMLButtonElement>(null)
	const nextRef = useRef<HTMLButtonElement>(null)

	return (
		<section className='relative w-full'>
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

			<Swiper
				modules={[Navigation, Autoplay]}
				spaceBetween={20}
				slidesPerView={1}
				autoplay={{
					delay: 3000,
					disableOnInteraction: false,
					pauseOnMouseEnter: true,
				}}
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
						// @ts-expect-error adad
						swiper.params.navigation.prevEl = prevRef.current
						// @ts-expect-error adada
						swiper.params.navigation.nextEl = nextRef.current
					}
					swiper.navigation.init()
					swiper.navigation.update()
				}}
			>
				{curatedCollections.map(collection => (
					<SwiperSlide key={collection.id} className='pb-4'>
						<Link href={`/collections/${collection.id}`}>
							<div className='group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition p-4 h-full'>
								<div className='flex gap-3 mb-4'>
									{collection.books.slice(0, 3).map((cover, idx) => (
										<div
											key={idx}
											className='relative h-32 w-24 overflow-hidden rounded-lg bg-slate-100'
										>
											<Image
												src={cover}
												alt={collection.title}
												fill
												className='object-cover group-hover:scale-105 transition-transform'
											/>
										</div>
									))}
								</div>

								<h3 className='font-semibold text-slate-800 group-hover:text-indigo-600 transition line-clamp-2'>
									{collection.title}
								</h3>

								<p className='mt-1 text-sm text-slate-600 line-clamp-2'>
									{collection.description}
								</p>

								<span className='mt-3 inline-block text-xs font-semibold text-indigo-600'>
									View collection →
								</span>
							</div>
						</Link>
					</SwiperSlide>
				))}
			</Swiper>
		</section>
	)
}

export default CuratedCollectionsSwiper
