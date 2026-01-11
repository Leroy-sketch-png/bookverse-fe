import WhyChooseUs from '@/components/WhyChooseUs'

const AboutSection = () => {
	return (
		<section
			id='about'
			className='bg-gray-50 py-20 px-4 md:px-6 mt-5 scroll-mt-16 md:scroll-mt-24'
		>
			<div className='max-w-6xl mx-auto'>
				<div className='text-center mb-14'>
					<h2 className='text-3xl md:text-4xl font-bold text-gray-900 mb-3'>
						About <span className='text-indigo-600'>BookVerse</span>
					</h2>
					<p className='text-gray-600 max-w-2xl mx-auto'>
						A smart platform built to help you discover and enjoy books
						effortlessly.
					</p>
				</div>

				<div className='grid md:grid-cols-2 gap-10 items-center'>
					{/* Text */}
					<div className='space-y-5'>
						<h3 className='text-2xl font-semibold text-gray-900'>
							Built for modern readers
						</h3>
						<p className='text-gray-600 leading-relaxed'>
							BookVerse helps readers explore new genres, find great books, and
							manage their personal libraries in one simple place.
						</p>
					</div>

					{/* Features */}
					<div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>
						<div className='bg-white p-5 rounded-xl border'>
							<div className='text-2xl mb-2'>📚</div>
							<p className='font-medium text-gray-900'>Smart Picks</p>
							<p className='text-sm text-gray-500'>Books you’ll love</p>
						</div>

						<div className='bg-white p-5 rounded-xl border'>
							<div className='text-2xl mb-2'>🔍</div>
							<p className='font-medium text-gray-900'>Easy Search</p>
							<p className='text-sm text-gray-500'>Find books fast</p>
						</div>

						<div className='bg-white p-5 rounded-xl border'>
							<div className='text-2xl mb-2'>❤️</div>
							<p className='font-medium text-gray-900'>For Book Lovers</p>
							<p className='text-sm text-gray-500'>Built for readers</p>
						</div>
					</div>
				</div>

				<WhyChooseUs />
			</div>
		</section>
	)
}

export default AboutSection
