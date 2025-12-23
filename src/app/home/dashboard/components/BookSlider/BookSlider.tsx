'use client'

import { Book } from '@/hooks/useBooks'
import { ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useRef } from 'react'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

interface BookSliderProps {
	books: Book[]
	title?: string
	subtitle?: string
}

const BookSlider = ({ books, title, subtitle }: BookSliderProps) => {
	const prevRef = useRef<HTMLButtonElement>(null)
	const nextRef = useRef<HTMLButtonElement>(null)
	const router = useRouter()

	return (
		<section className='relative w-full'>
			{/* Header */}
			<div className='flex flex-col md:mb-5 mb-3'>
				{title && (
					<h2 className='text-xl font-bold text-slate-800 tracking-tight'>
						{title}
					</h2>
				)}
				{subtitle && <p className='text-sm text-slate-600'>{subtitle}</p>}
			</div>

			<div
				className='
							absolute -bottom-8 z-10 flex items-center gap-2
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
				modules={[Navigation, Pagination, Autoplay]}
				spaceBetween={20}
				slidesPerView={1}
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
				pagination={{
					clickable: true,
					el: '',
				}}
				autoplay={{
					delay: 4500,
					disableOnInteraction: false,
				}}
				onInit={swiper => {
					// eslint-disable-next-line @typescript-eslint/ban-ts-comment
					// @ts-expect-error
					swiper.params.navigation.prevEl = prevRef.current
					// eslint-disable-next-line @typescript-eslint/ban-ts-comment
					// @ts-expect-error
					swiper.params.navigation.nextEl = nextRef.current
					swiper.navigation.init()
					swiper.navigation.update()
				}}
			>
				{books.map(book => (
					<SwiperSlide key={book.id} className='pb-6'>
						<div
							onClick={() => router.push(`/books/${book.id}`)}
							className='
      relative bg-white rounded-2xl border border-slate-100
      shadow-sm hover:shadow-lg transition
      group cursor-pointer flex flex-col overflow-hidden
    '
						>
							<button
								className='absolute top-3 right-3 z-10
        bg-white p-2 rounded-full shadow
        hover:bg-indigo-50 transition'
								onClick={e => e.preventDefault()}
							>
								<ShoppingCart className='w-4 h-4 text-indigo-600' />
							</button>

							{/* Cover */}
							<div className='relative h-60 bg-slate-100 overflow-hidden'>
								<Image
									src={book.cover}
									alt={book.title}
									fill
									className='group-hover:scale-105 
									transition-transform duration-300'
								/>
							</div>

							{/* Content */}
							<div className='p-4 flex flex-col h-[150px]'>
								{/* Title */}
								<h3
									className='
      font-semibold text-slate-800
      line-clamp-2 min-h-[3rem]
      leading-snug
      group-hover:text-indigo-600 transition
    '
								>
									{book.title}
								</h3>

								{/* Author */}
								<p className='text-sm text-slate-600 line-clamp-1 leading-snug'>
									{book.author}
								</p>

								{/* Price + rating */}
								<div className='mt-auto flex items-end justify-between'>
									{/* Price */}
									<div className='flex items-center gap-2'>
										<span className='text-lg font-bold text-slate-800'>
											${book.price.toFixed(2)}
										</span>

										{/* Discount (optional) */}
										{book.discount && (
											<span className='text-xs text-slate-400 line-through'>
												${(book.price / (1 - book.discount / 100)).toFixed(2)}
											</span>
										)}
									</div>

									{/* Rating */}
									<div className='flex items-center gap-1 text-sm text-yellow-500'>
										<span>⭐</span>
										<span className='font-medium'>
											{book.rating.toFixed(1)}
										</span>
									</div>
								</div>
							</div>
						</div>
					</SwiperSlide>
				))}
			</Swiper>
		</section>
	)
}

export default BookSlider
