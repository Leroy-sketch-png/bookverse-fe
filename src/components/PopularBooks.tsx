'use client'

import BookCard from '@/components/BookCard'
import { BookCarouselSkeleton } from '@/components/BookCardSkeleton'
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
	const { books, loading } = usePopularBooks(true)

	return (
		<div className='w-full relative pb-14'>
			{/* Navigation arrows - pb-14 on container reserves space for -bottom-10 position */}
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

			<Swiper
				modules={[Navigation, Autoplay]}
				spaceBetween={20}
				slidesPerView={1}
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
					delay: 4000,
					disableOnInteraction: false,
					pauseOnMouseEnter: true,
				}}
				loop={books.length >= 5} // Only enable loop when we have enough slides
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
					<BookCarouselSkeleton count={5} />
				) : books.length === 0 ? (
					<div className='text-center py-8 text-stone'>No popular books yet</div>
				) : (
					books.map(book => (
						<SwiperSlide key={book.id} className='pb-4'>
							<BookCard book={book} />
						</SwiperSlide>
					))
				)}
			</Swiper>
		</div>
	)
}

export default PopularBooks
