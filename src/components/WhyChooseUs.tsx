import { Library, Search, Zap, ShieldCheck } from 'lucide-react'

/**
 * P5 #123: Replaced emojis with Lucide icons for design system consistency.
 * Design rule: NO emojis. Consistent icon library throughout app.
 */
const WhyChooseUs = () => {
	return (
		<div className='mt-16'>
			<h3 className='text-2xl font-semibold text-charcoal text-center mb-8'>
				Why readers choose <span className='text-burgundy'>BookVerse</span>
			</h3>

			<div className='grid sm:grid-cols-2 md:grid-cols-4 gap-6'>
				<div className='bg-ivory p-6 rounded-lg border border-linen text-center shadow-literary'>
					<div className='w-12 h-12 rounded-full bg-burgundy/10 flex items-center justify-center mx-auto mb-3'>
						<Library className='w-6 h-6 text-burgundy' />
					</div>
					<p className='font-medium text-charcoal'>Vast Collection</p>
					<p className='text-sm text-stone'>
						Thousands of books across genres
					</p>
				</div>

				<div className='bg-ivory p-6 rounded-lg border border-linen text-center shadow-literary'>
					<div className='w-12 h-12 rounded-full bg-forest/10 flex items-center justify-center mx-auto mb-3'>
						<Search className='w-6 h-6 text-forest' />
					</div>
					<p className='font-medium text-charcoal'>Easy Discovery</p>
					<p className='text-sm text-stone'>Browse by category and author</p>
				</div>

				<div className='bg-ivory p-6 rounded-lg border border-linen text-center shadow-literary'>
					<div className='w-12 h-12 rounded-full bg-navy/10 flex items-center justify-center mx-auto mb-3'>
						<Zap className='w-6 h-6 text-navy' />
					</div>
					<p className='font-medium text-charcoal'>Fast & Smooth</p>
					<p className='text-sm text-stone'>Seamless browsing experience</p>
				</div>

				<div className='bg-ivory p-6 rounded-lg border border-linen text-center shadow-literary'>
					<div className='w-12 h-12 rounded-full bg-copper/10 flex items-center justify-center mx-auto mb-3'>
						<ShieldCheck className='w-6 h-6 text-copper' />
					</div>
					<p className='font-medium text-charcoal'>Secure Platform</p>
					<p className='text-sm text-stone'>Safe and trusted checkout</p>
				</div>
			</div>
		</div>
	)
}

export default WhyChooseUs
