'use client'

import { ChevronLeft, ChevronRight, Eye } from 'lucide-react'
import Image from 'next/image'
import { useRef, useState } from 'react'
import { Autoplay, Navigation, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import Modal from '@/components/Modal'
import { Author } from '@/lib/@types'

// Default avatar for authors without images
const DEFAULT_AUTHOR_AVATAR = 'https://ui-avatars.com/api/?background=6366f1&color=fff&name='

interface AuthorsListProps {
	authors: Author[]
}

const AuthorsSlider: React.FC<AuthorsListProps> = ({ authors }) => {
	const prevRef = useRef<HTMLButtonElement>(null)
	const nextRef = useRef<HTMLButtonElement>(null)

	const [selectedAuthor, setSelectedAuthor] = useState<Author | null>(null)
	const [isModalOpen, setIsModalOpen] = useState(false)

	const openModal = (author: Author) => {
		setSelectedAuthor(author)
		setIsModalOpen(true)
	}

	const closeModal = () => {
		setSelectedAuthor(null)
		setIsModalOpen(false)
	}

	return (
		<div className='relative px-2 pb-6'>
			{/* Navigation buttons */}
			<div className='absolute bottom-1 z-10 flex items-center gap-2 left-1/2 -translate-x-1/2 md:left-auto md:right-0 md:translate-x-0'>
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
				modules={[Pagination, Navigation, Autoplay]}
				spaceBetween={20}
				loop={authors.length >= 5} // Only enable loop when we have enough slides
				pagination={{
					clickable: true,
					bulletClass: 'swiper-pagination-bullet bg-gray-300 opacity-70',
					bulletActiveClass: 'bg-blue-500 opacity-100',
					el: '',
				}}
				autoplay={{
					delay: 3000,
					disableOnInteraction: false,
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
						<div className='bg-white rounded-2xl shadow-sm p-5 flex flex-col items-center text-center hover:shadow-lg transition-all duration-300 border border-gray-100 relative'>
							{/* Avatar */}
							<div className='w-24 h-24 relative mb-3'>
								<Image
									src={author.avatar || `${DEFAULT_AUTHOR_AVATAR}${encodeURIComponent(author.name)}`}
									alt={author.name}
									fill
									sizes='96px'
									className='rounded-full object-cover transition-transform duration-300 select-none'
								/>
							</div>

							{/* Name */}
							<h3 className='text-base font-semibold text-gray-900 truncate mb-1'>
								{author.name}
							</h3>

							{/* Position / Genre */}
							<p className='text-xs text-gray-500 mb-2 line-clamp-2'>
								{author.position || author.mainGenre || ''}
							</p>

							{/* Nationality & DOB */}
							<p className='text-xs text-gray-500 mb-1'>
								{author.nationality ? `${author.nationality}` : ''}{' '}
								{author.dob ? `• ${author.dob?.split('-')[0]}` : ''}
							</p>

							{/* Books Count */}
							<div className='flex flex-col items-center text-xs text-gray-600 mb-1'>
								<span className='font-semibold text-gray-900'>
									{author.booksCount}
								</span>
								<span>Books</span>
							</div>

							{/* Eye icon to open modal */}
							<button
								onClick={() => openModal(author)}
								className='absolute top-2 right-2 p-1 rounded-full bg-gray-100 hover:bg-gray-200 transition'
								title='View details'
							>
								<Eye className='w-5 h-5 text-gray-600' />
							</button>
						</div>
					</SwiperSlide>
				))}
			</Swiper>

			{/* Modal */}
			{selectedAuthor && (
				<Modal
					isOpen={isModalOpen}
					onClose={closeModal}
					title={selectedAuthor.name}
					maxWidth='md'
				>
					<div className='flex flex-col items-center'>
						<div className='w-32 h-32 relative mb-2'>
							<Image
								src={selectedAuthor.avatar || `${DEFAULT_AUTHOR_AVATAR}${encodeURIComponent(selectedAuthor.name)}`}
								alt={selectedAuthor.name}
								fill
								className='rounded-full object-cover select-none cursor-pointer'
							/>
						</div>

						{/* Tên tác giả dưới avatar */}
						<h3 className='text-lg font-semibold text-gray-900'>
							{selectedAuthor.name}
						</h3>

						{/* Position / Genre */}
						<p className='text-sm text-gray-500 mb-2'>
							{selectedAuthor.position || selectedAuthor.mainGenre || ''}
						</p>

						{/* Books Count */}
						<p className='text-sm text-gray-600 mb-2'>
							<b>Books:</b> {selectedAuthor.booksCount}
						</p>

						{/* Nationality */}
						{selectedAuthor.nationality && (
							<p className='text-sm text-gray-600 mb-2'>
								<b>Nationality:</b> {selectedAuthor.nationality}
							</p>
						)}

						{/* Date of Birth */}
						{selectedAuthor.dob && (
							<p className='text-sm text-gray-600 mb-2'>
								<b>Date of Birth:</b> {selectedAuthor.dob}
							</p>
						)}

						{/* Awards */}
						{selectedAuthor.awards && selectedAuthor.awards.length > 0 && (
							<p className='text-sm text-gray-600 mb-2'>
								<b>Awards:</b> {selectedAuthor.awards.join(', ')}
							</p>
						)}

						{/* Website */}
						{selectedAuthor.website && (
							<p className='text-sm text-blue-600 underline mb-2'>
								<a
									href={selectedAuthor.website}
									target='_blank'
									rel='noopener noreferrer'
								>
									Visit Website
								</a>
							</p>
						)}

						{/* Bio */}
						{selectedAuthor.bio && (
							<p className='mt-2 text-sm text-gray-700 text-center'>
								{selectedAuthor.bio}
							</p>
						)}
					</div>
				</Modal>
			)}
		</div>
	)
}

export default AuthorsSlider
