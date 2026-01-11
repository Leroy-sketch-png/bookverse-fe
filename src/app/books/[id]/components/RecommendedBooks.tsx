'use client'

import ListingCard from '@/components/ListingCard'
import { ListingItem } from '@/services/listings'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

interface RecommendedBooksProps {
	listings: ListingItem[]
	loading?: boolean
}

const RecommendedBooks = ({ listings, loading }: RecommendedBooksProps) => {
	const prevRef = useRef<HTMLButtonElement>(null)
	const nextRef = useRef<HTMLButtonElement>(null)

	if (loading) {
		return (
			<div className='mt-16 rounded-2xl bg-white p-8 shadow-sm'>
				<h3 className='text-xl font-bold mb-6'>⭐ Recommended for you</h3>
				<div className='text-center py-8 text-slate-500'>Loading recommendations...</div>
			</div>
		)
	}

	if (listings.length === 0) {
		return null
	}

	return (
		<div className='mt-16 rounded-2xl bg-white p-8 shadow-sm'>
			<div className='flex items-center justify-between mb-6'>
				<h3 className='text-xl font-bold flex items-center gap-2'>
					⭐ Recommended for you
				</h3>

				<div className='flex gap-2'>
					<button
						ref={prevRef}
						className='p-2 rounded-full border hover:bg-slate-100 transition'
					>
						<ChevronLeft size={18} />
					</button>
					<button
						ref={nextRef}
						className='p-2 rounded-full border hover:bg-slate-100 transition'
					>
						<ChevronRight size={18} />
					</button>
				</div>
			</div>

			{/* Swiper */}
			<Swiper
				modules={[Pagination, Navigation]}
				spaceBetween={20}
				loop={listings.length >= 5} // Only enable loop when we have enough slides
				pagination={{
					clickable: true,
					bulletClass: 'swiper-pagination-bullet bg-gray-300 opacity-70',
					bulletActiveClass: 'bg-blue-500 opacity-100',
					el: '',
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
				breakpoints={{
					0: { slidesPerView: 1.2 },
					480: { slidesPerView: 2 },
					768: { slidesPerView: 3 },
					1024: { slidesPerView: 4 },
					1280: { slidesPerView: 5 },
				}}
				className='!pb-10'
			>
				{listings.map(listing => (
					<SwiperSlide key={listing.id}>
						<ListingCard listing={listing} />
					</SwiperSlide>
				))}
			</Swiper>
		</div>
	)
}

export default RecommendedBooks
