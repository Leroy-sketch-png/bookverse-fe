'use client'

import BookCard from '@/components/BookCard'
import { BookCarouselSkeleton } from '@/components/BookCardSkeleton'
import { useTrendingBooks } from '@/hooks/use-trending-books'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

const TrendingBooks = () => {
	const prevRef = useRef<HTMLButtonElement>(null)
	const nextRef = useRef<HTMLButtonElement>(null)
	const { books, loading } = useTrendingBooks(true)

	return (
		<section className='relative w-full mb-3 pb-14'>
			{/* Navigation arrows - pb-14 reserves space for -bottom-10 position */}
			<div
				className='
					absolute -bottom-10 z-10 flex items-center gap-2
					left-1/2 -translate-x-1/2
					md:left-auto md:right-0 md:translate-x-0
				'
			>
				<button
					ref={prevRef}
					type='button'
					aria-label='Previous books'
					className='bg-ivory border border-linen shadow-literary rounded-full p-2 hover:bg-parchment transition-literary'
				>
					<ChevronLeft className='w-5 h-5 text-walnut' />
				</button>

				<button
					ref={nextRef}
					type='button'
					aria-label='Next books'
					className='bg-ivory border border-linen shadow-literary rounded-full p-2 hover:bg-parchment transition-literary'
				>
					<ChevronRight className='w-5 h-5 text-walnut' />
				</button>
			</div>

			{/* Swiper */}
			<Swiper
				modules={[Navigation, Autoplay]}
				spaceBetween={20}
				slidesPerView={1}
				loop={books.length >= 5} // Only enable loop when we have enough slides
				pagination={{
					clickable: true,
					bulletClass: 'swiper-pagination-bullet bg-linen opacity-70',
					bulletActiveClass: 'bg-burgundy opacity-100',
					el: '',
				}}
				autoplay={{
					delay: 4000,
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
				{loading ? (
					<BookCarouselSkeleton count={5} />
				) : books.length === 0 ? (
					<div className='text-center py-8 text-stone'>No trending books yet</div>
				) : (
					books.map(book => (
						<SwiperSlide key={book.id} className='pb-4'>
							<BookCard book={book} />
						</SwiperSlide>
					))
				)}
			</Swiper>
		</section>
	)
}

export default TrendingBooks
