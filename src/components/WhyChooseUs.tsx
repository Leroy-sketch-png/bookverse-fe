const WhyChooseUs = () => {
	return (
		<div className='mt-16'>
			<h3 className='text-2xl font-semibold text-gray-900 text-center mb-8'>
				Why readers choose <span className='text-indigo-600'>BookVerse</span>
			</h3>

			<div className='grid sm:grid-cols-2 md:grid-cols-4 gap-6'>
				<div className='bg-white p-6 rounded-xl border text-center'>
					<div className='text-3xl mb-3'>📚</div>
					<p className='font-medium text-gray-900'>Vast Collection</p>
					<p className='text-sm text-gray-500'>
						Thousands of books across genres
					</p>
				</div>

				<div className='bg-white p-6 rounded-xl border text-center'>
					<div className='text-3xl mb-3'>🔍</div>
					<p className='font-medium text-gray-900'>Easy Discovery</p>
					<p className='text-sm text-gray-500'>Browse by category and author</p>
				</div>

				<div className='bg-white p-6 rounded-xl border text-center'>
					<div className='text-3xl mb-3'>⚡</div>
					<p className='font-medium text-gray-900'>Fast & Smooth</p>
					<p className='text-sm text-gray-500'>Seamless browsing experience</p>
				</div>

				<div className='bg-white p-6 rounded-xl border text-center'>
					<div className='text-3xl mb-3'>🔒</div>
					<p className='font-medium text-gray-900'>Secure Platform</p>
					<p className='text-sm text-gray-500'>Safe and trusted checkout</p>
				</div>
			</div>
		</div>
	)
}

export default WhyChooseUs
