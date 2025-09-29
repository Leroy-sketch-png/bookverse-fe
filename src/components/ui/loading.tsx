const Loading = () => {
	return (
		<div className='flex flex-col items-center justify-center h-screen text-center'>
			<div
				className='w-13 h-13 border-4 border-t-transparent border-[#11DCE8] rounded-full 
			animate-spin mb-3'
			/>

			<div className='flex flex-col items-center justify-center text-center select-none mt-4'>
				<h1 className='text-2xl font-bold'>Loading...</h1>
				<p className='md:text-sm text-xs text-gray-500'>
					Please wait while we prepare your content.
				</p>
			</div>
		</div>
	)
}

export default Loading
