'use client'

import BookSlide from '@/components/BookSlide'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef } from 'react'
import { Autoplay, Navigation } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { useBooks } from '@/hooks/use-books'

interface CategoryBooksProps {
	categoryId: number
}

const CategoryBooks = ({ categoryId }: CategoryBooksProps) => {
	const prevRef = useRef<HTMLButtonElement>(null)
	const nextRef = useRef<HTMLButtonElement>(null)

	const { books, loading } = useBooks({
		categoryId: categoryId,
		page: 0,
		size: 20,
	})

	if (loading) {
		return <div className='text-sm text-muted-foreground'>Loading books...</div>
	}

	if (!books.length) {
		return (
			<div className='text-sm text-muted-foreground'>
				No books found in this category.
			</div>
		)
	}

	return (
		<section className='relative w-full mb-3'>
			<div
				className='
          absolute -bottom-9 z-10 flex items-center gap-2
          left-1/2 -translate-x-1/2
          md:left-auto md:right-0 md:translate-x-0
        '
			>
				<button
					ref={prevRef}
					className='bg-white border border-gray-200 shadow-md 
          rounded-full p-2 hover:bg-gray-100 transition'
				>
					<ChevronLeft className='w-5 h-5 text-gray-600' />
				</button>

				<button
					ref={nextRef}
					className='bg-white border border-gray-200 shadow-md 
          rounded-full p-2 hover:bg-gray-100 transition'
				>
					<ChevronRight className='w-5 h-5 text-gray-600' />
				</button>
			</div>

			<Swiper
				modules={[Navigation, Autoplay]}
				spaceBetween={20}
				loop={books.length >= 5} // Only enable loop when we have enough slides
				autoplay={{
					delay: 3500,
					disableOnInteraction: false,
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
				{books.map(listing => (
					<SwiperSlide key={listing.id} className='pb-4'>
						<BookSlide listing={listing} />
					</SwiperSlide>
				))}
			</Swiper>
		</section>
	)
}

export default CategoryBooks
