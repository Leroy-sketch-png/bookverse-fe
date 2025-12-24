'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

interface RecommendedBook {
	id: string
	title: string
	image: string
	price: number
	rating?: number
}

interface RecommendedBooksProps {
	books: RecommendedBook[]
}

const RecommendedBooks = ({ books }: RecommendedBooksProps) => {
	const prevRef = useRef<HTMLButtonElement>(null)
	const nextRef = useRef<HTMLButtonElement>(null)

	return (
		<div className='mt-16 rounded-2xl bg-white p-8 shadow-sm'>
			{/* Header */}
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
				pagination={{
					clickable: true,
					bulletClass: 'swiper-pagination-bullet bg-gray-300 opacity-70',
					bulletActiveClass: 'bg-blue-500 opacity-100',
				}}
				navigation={{
					prevEl: prevRef.current,
					nextEl: nextRef.current,
				}}
				onBeforeInit={swiper => {
					if (typeof swiper.params.navigation !== 'boolean') {
						// @ts-expect-error bca
						swiper.params.navigation.prevEl = prevRef.current
						// @ts-expect-error daad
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
				{books.map(book => (
					<SwiperSlide key={book.id}>
						<div
							className='bg-white rounded-2xl border border-gray-100 p-4 
							hover:shadow-lg transition-all duration-300 h-full'
						>
							{/* Image */}
							<div className='relative h-48 mb-3'>
								<Image
									src={book.image}
									alt={book.title}
									fill
									className='rounded-xl object-cover'
								/>
							</div>

							{/* Info */}
							<p className='text-sm font-semibold truncate'>{book.title}</p>

							{/* Rating */}
							{book.rating && (
								<div className='flex items-center gap-1 text-xs text-yellow-500 mt-1'>
									<Star size={14} className='fill-yellow-400' />
									<span>{book.rating}</span>
								</div>
							)}

							{/* Price */}
							<p className='text-red-500 font-semibold text-sm mt-1'>
								${book.price.toFixed(2)}
							</p>
						</div>
					</SwiperSlide>
				))}
			</Swiper>
		</div>
	)
}

export default RecommendedBooks
