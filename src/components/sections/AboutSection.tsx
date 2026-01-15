import WhyChooseUs from '@/components/WhyChooseUs'
import { BookOpen, Search, Heart } from 'lucide-react'

/**
 * P5 #123: Replaced emojis with Lucide icons for design system consistency.
 * Design rule: NO emojis. Dashboard uses Lucide, landing should too.
 */
const AboutSection = () => {
	return (
		<section
			id='about'
			className='bg-parchment py-20 px-4 md:px-6 mt-5 scroll-mt-16 md:scroll-mt-24'
		>
			<div className='max-w-6xl mx-auto'>
				<div className='text-center mb-14'>
					<h2 className='text-3xl md:text-4xl font-bold text-charcoal mb-3'>
						About <span className='text-burgundy'>BookVerse</span>
					</h2>
					<p className='text-walnut max-w-2xl mx-auto'>
						A smart platform built to help you discover and enjoy books
						effortlessly.
					</p>
				</div>

				<div className='grid md:grid-cols-2 gap-10 items-center'>
					{/* Text */}
					<div className='space-y-5'>
						<h3 className='text-2xl font-semibold text-charcoal'>
							Built for modern readers
						</h3>
						<p className='text-walnut leading-relaxed'>
							BookVerse helps readers explore new genres, find great books, and
							manage their personal libraries in one simple place.
						</p>
					</div>

					{/* Features - P5 #123: Now using Lucide icons */}
					<div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
						<div className='bg-white p-5 rounded border border-linen'>
							<div className='w-10 h-10 rounded-lg bg-burgundy/10 flex items-center justify-center mb-2'>
								<BookOpen className='w-5 h-5 text-burgundy' />
							</div>
							<p className='font-medium text-charcoal'>Smart Picks</p>
							<p className='text-sm text-stone'>Books you&apos;ll love</p>
						</div>

						<div className='bg-white p-5 rounded border border-linen'>
							<div className='w-10 h-10 rounded-lg bg-forest/10 flex items-center justify-center mb-2'>
								<Search className='w-5 h-5 text-forest' />
							</div>
							<p className='font-medium text-charcoal'>Easy Search</p>
							<p className='text-sm text-stone'>Find books fast</p>
						</div>

						<div className='bg-white p-5 rounded border border-linen'>
							<div className='w-10 h-10 rounded-lg bg-copper/10 flex items-center justify-center mb-2'>
								<Heart className='w-5 h-5 text-copper' />
							</div>
							<p className='font-medium text-charcoal'>For Book Lovers</p>
							<p className='text-sm text-stone'>Built for readers</p>
						</div>
					</div>
				</div>

				<WhyChooseUs />
			</div>
		</section>
	)
}

export default AboutSection
