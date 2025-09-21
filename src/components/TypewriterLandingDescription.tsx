'use client'
import React from 'react'
import { Typewriter } from 'react-simple-typewriter'

const TypewriterLandingDescription = () => {
	const descriptions = [
		'An intelligent e-commerce platform for books.',
		'Smart shopping made for book lovers.',
		'Discover, explore, and enjoy books effortlessly.',
		'Where technology meets the love of reading.',
	]

	return (
		<p className='md:text-lg text-sm text-gray-600'>
			<Typewriter
				words={descriptions}
				loop={0}
				cursor
				typeSpeed={50}
				deleteSpeed={30}
				delaySpeed={2000}
			/>
		</p>
	)
}

export default TypewriterLandingDescription
