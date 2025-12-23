'use client'

import Image from 'next/image'
import { useState, useRef } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Navigation } from 'swiper/modules'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'

interface Author {
	id: number
	name: string
	avatar: string
	position: string
	isFollowing: boolean
	booksCount: number
	followers: number
}

const AuthorsSlider: React.FC = () => {
	const [authors, setAuthors] = useState<Author[]>([
		{
			id: 1,
			name: 'Nguyen Nhat Anh',
			avatar:
				'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
			position: 'Children’s Author',
			isFollowing: false,
			booksCount: 45,
			followers: 12500,
		},
		{
			id: 2,
			name: 'Tran Dang Khoa',
			avatar:
				'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
			position: 'Poet, Writer',
			isFollowing: true,
			booksCount: 32,
			followers: 8900,
		},
		{
			id: 3,
			name: 'Nguyen Ngoc Tu',
			avatar:
				'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80',
			position: 'Contemporary Writer',
			isFollowing: false,
			booksCount: 28,
			followers: 15600,
		},
		{
			id: 4,
			name: 'Ho Anh Thai',
			avatar:
				'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
			position: 'Writer, Diplomat',
			isFollowing: false,
			booksCount: 37,
			followers: 11200,
		},
		{
			id: 5,
			name: 'Nguyen Quang Thieu',
			avatar:
				'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
			position: 'Poet, Essayist',
			isFollowing: false,
			booksCount: 24,
			followers: 10200,
		},
		{
			id: 6,
			name: 'Bao Ninh',
			avatar:
				'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=200&q=80',
			position: 'Novelist',
			isFollowing: false,
			booksCount: 15,
			followers: 8700,
		},
	])

	const handleFollow = (authorId: number) => {
		setAuthors(prev =>
			prev.map(a =>
				a.id === authorId ? { ...a, isFollowing: !a.isFollowing } : a,
			),
		)
	}

	const prevRef = useRef<HTMLButtonElement>(null)
	const nextRef = useRef<HTMLButtonElement>(null)

	return (
		<div className='relative px-2 pb-6'>
			<div
				className='
		absolute bottom-1 z-10 flex items-center gap-2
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
				modules={[Pagination, Navigation]}
				spaceBetween={20}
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
				slidesPerView={1}
				breakpoints={{
					0: { slidesPerView: 1 },
					480: { slidesPerView: 2 },
					768: { slidesPerView: 3 },
					1024: { slidesPerView: 4 },
					1280: { slidesPerView: 5 },
				}}
				className='!pb-10'
			>
				{authors.map(author => (
					<SwiperSlide key={author.id}>
						<div
							className='bg-white rounded-2xl shadow-sm p-5 flex flex-col items-center 
								text-center hover:shadow-lg transition-all duration-300 border border-gray-100'
						>
							{/* Avatar */}
							<div className='w-20 h-20 relative mb-3 group'>
								<Image
									src={author.avatar}
									alt={author.name}
									fill
									className='rounded-full 
                                    object-cover group-hover:scale-105 transition-transform 
                                    duration-300 select-none'
								/>
							</div>

							{/* Info */}
							<h3 className='text-base font-semibold text-gray-900 truncate'>
								{author.name}
							</h3>
							<p className='text-xs text-gray-500 mb-3 line-clamp-2'>
								{author.position}
							</p>

							{/* Stats */}
							<div className='flex justify-center gap-4 text-xs text-gray-600 mb-3'>
								<div className='flex flex-col items-center'>
									<span className='font-semibold text-gray-900'>
										{author.booksCount}
									</span>
									<span>Books</span>
								</div>
								<div className='flex flex-col items-center'>
									<span className='font-semibold text-gray-900'>
										{author.followers.toLocaleString()}
									</span>
									<span>Followers</span>
								</div>
							</div>

							<button
								onClick={() => handleFollow(author.id)}
								className={`w-full py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
									author.isFollowing
										? 'bg-gray-100 text-gray-700 hover:bg-gray-200 border-gray-300'
										: 'bg-blue-500 text-white hover:bg-blue-600 shadow-sm'
								}`}
							>
								{author.isFollowing ? 'Following' : 'Follow'}
							</button>
						</div>
					</SwiperSlide>
				))}
			</Swiper>
		</div>
	)
}

export default AuthorsSlider
