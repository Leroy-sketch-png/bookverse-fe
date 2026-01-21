import { useState, useEffect } from 'react'

export const useDeviceSize = (): [number, number] => {
	const [width, setWidth] = useState(0)
	const [height, setHeight] = useState(0)

	useEffect(() => {
		// Only run on client side
		if (typeof window === 'undefined') return
		
		const handleWindowResize = () => {
			setWidth(window.innerWidth)
			setHeight(window.innerHeight)
		}
		
		handleWindowResize()
		window.addEventListener('resize', handleWindowResize)
		return () => window.removeEventListener('resize', handleWindowResize)
	}, [])

	return [width, height]
}
