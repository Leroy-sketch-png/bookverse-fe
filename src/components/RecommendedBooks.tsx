'use client'

import { useRecommendedBooks } from '@/hooks/useRecommendBooks'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react'
import { useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/navigation'

const RecommendedBooks = () => {
	const router = useRouter()
	const { loading, books } = useRecommendedBooks(true)

	const prevRef = useRef<HTMLButtonElement>(null)
	const nextRef = useRef<HTMLButtonElement>(null)

	if (loading) {
		return <div className='h-40 rounded-xl bg-slate-100 animate-pulse' />
	}

	if (!books || books.length === 0) return null

	return (
		<section className='relative space-y-4 mt-12 md:mb-4 mb-10'>
			{/* Header */}
			<div className='flex md:items-end md:justify-between gap-4 md:flex-row flex-col'>
				<div className='relative'>
					<h2 className='text-xl font-bold text-slate-800 tracking-tight'>
						Recommended for You
					</h2>
					<p className='mt-1 text-sm text-slate-500'>
						Hand-picked books based on your reading taste
					</p>
				</div>

				<button
					onClick={() => router.push('/discover')}
					className='
					w-fit
      inline-flex items-center gap-1.5
      text-sm font-medium text-indigo-600
      px-3 py-1.5 rounded-md
      hover:bg-indigo-50 hover:text-indigo-700
      transition
    '
				>
					Explore more
					<span className='text-base leading-none'>→</span>
				</button>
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

			{/* Swiper */}
			<Swiper
				modules={[Navigation]}
				spaceBetween={16}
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
				{books.map(book => (
					<SwiperSlide key={book.id} className='pb-4'>
						<div
							onClick={() => router.push(`/books/${book.id}`)}
							className='relative bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-lg transition group cursor-pointer'
						>
							{/* Action */}
							<button
								className='absolute top-3 right-3 z-10 bg-white p-2 rounded-full shadow hover:bg-indigo-50 transition'
								onClick={e => e.preventDefault()}
							>
								<ShoppingCart className='w-4 h-4 text-indigo-600' />
							</button>

							{/* Cover */}
							<div className='relative h-60 rounded-t-2xl overflow-hidden bg-slate-100'>
								<Image
									src={book.coverUrl}
									alt={book.title}
									fill
									className='group-hover:scale-105 transition-transform duration-300'
								/>
							</div>

							{/* Content */}
							<div className='p-4 flex flex-col h-[140px]'>
								{/* Title */}
								<h3
									className='
      font-semibold text-slate-800
      line-clamp-2 min-h-[3rem]
      group-hover:text-indigo-600 transition
      leading-snug
    '
								>
									{book.title}
								</h3>

								{/* Author – sát ngay dưới title */}
								<p className='text-sm text-slate-600 line-clamp-1 min-h-[1.25rem] leading-snug'>
									{book.author}
								</p>

								{/* Meta nằm đáy */}
								<div className='mt-auto'>
									<span className='text-xs text-slate-500'>
										Based on your interests
									</span>
								</div>
							</div>
						</div>
					</SwiperSlide>
				))}
			</Swiper>
		</section>
	)
}

export default RecommendedBooks
