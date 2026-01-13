'use client'

import Image from 'next/image'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'

const LandingImageSwiper = () => {
	const slides = [
		{ id: 1, image: '/images/hero/hero-4.jpg', alt: 'Reading books' },
		{ id: 2, image: '/images/hero/hero-2.jpg', alt: 'Book library' },
		{ id: 3, image: '/images/hero/hero-3.jpg', alt: 'Books stack' },
		{ id: 4, image: '/images/hero/hero-1.jpg', alt: 'Books stack' },
	]

	return (
		<Swiper
			modules={[Autoplay, Pagination]}
			autoplay={{ delay: 4000 }}
			loop
			pagination={{
				clickable: true,
			}}
			style={{
				['--swiper-theme-color' as any]: '#ffffff',
			}}
			className='w-full h-[560px] rounded-3xl overflow-hidden'
		>
			{slides.map(slide => (
				<SwiperSlide
					key={slide.id}
					className='relative h-full overflow-hidden rounded-3xl'
				>
					<Image
						src={slide.image}
						alt={slide.alt}
						fill
						sizes='(max-width: 768px) 100vw, 50vw'
						priority={slide.id === 1}
						className='object-cover cursor-pointer'
					/>
				</SwiperSlide>
			))}
		</Swiper>
	)
}

export default LandingImageSwiper
