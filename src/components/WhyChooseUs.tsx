const WhyChooseUs = () => {
	return (
		<div className='mt-16'>
			<h3 className='text-2xl font-semibold text-charcoal text-center mb-8'>
				Why readers choose <span className='text-burgundy'>BookVerse</span>
			</h3>

			<div className='grid sm:grid-cols-2 md:grid-cols-4 gap-6'>
				<div className='bg-ivory p-6 rounded-xl border border-linen text-center'>
					<div className='text-3xl mb-3'>📚</div>
					<p className='font-medium text-charcoal'>Vast Collection</p>
					<p className='text-sm text-stone'>
						Thousands of books across genres
					</p>
				</div>

				<div className='bg-ivory p-6 rounded-xl border border-linen text-center'>
					<div className='text-3xl mb-3'>🔍</div>
					<p className='font-medium text-charcoal'>Easy Discovery</p>
					<p className='text-sm text-stone'>Browse by category and author</p>
				</div>

				<div className='bg-ivory p-6 rounded-xl border border-linen text-center'>
					<div className='text-3xl mb-3'>⚡</div>
					<p className='font-medium text-charcoal'>Fast & Smooth</p>
					<p className='text-sm text-stone'>Seamless browsing experience</p>
				</div>

				<div className='bg-ivory p-6 rounded-xl border border-linen text-center'>
					<div className='text-3xl mb-3'>🔒</div>
					<p className='font-medium text-charcoal'>Secure Platform</p>
					<p className='text-sm text-stone'>Safe and trusted checkout</p>
				</div>
			</div>
		</div>
	)
}

export default WhyChooseUs
