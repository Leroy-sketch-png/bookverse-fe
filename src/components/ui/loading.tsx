import Spinner from '@/components/ui/spinner'

const Loading = () => {
	return (
		<div className='flex flex-col items-center justify-center h-screen text-center bg-parchment'>
			<Spinner />

			<div className='flex flex-col items-center justify-center text-center select-none mt-4'>
				<h1 className='text-2xl font-bold text-charcoal'>Loading...</h1>
				<p className='md:text-sm text-xs text-walnut'>
					Please wait while we prepare your content.
				</p>
			</div>
		</div>
	)
}

export default Loading
