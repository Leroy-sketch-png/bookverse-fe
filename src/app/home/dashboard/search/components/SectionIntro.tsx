'use client'

type Props = {
	title?: string
	description?: string
}

export default function SectionIntro({
	title = 'Search Books',
	description = 'Explore a wide collection of books and refine your search to find the perfect match.',
}: Props) {
	return (
		<section className='mt-10' id='intro-section'>
			<div className='flex flex-col gap-1'>
				<h2 className='text-xl font-semibold text-charcoal tracking-tight'>
					{title}
				</h2>

				<p className='text-sm text-parchment0 max-w-2xl'>{description}</p>
			</div>
		</section>
	)
}
