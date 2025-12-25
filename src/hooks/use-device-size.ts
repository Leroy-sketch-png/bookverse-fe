import { useState, useLayoutEffect } from 'react'

export const useDeviceSize = (): [number, number] => {
	const [width, setWidth] = useState(0)
	const [height, setHeight] = useState(0)

	const handleWindowResize = () => {
		setWidth(window.innerWidth)
		setHeight(window.innerHeight)
	}

	useLayoutEffect(() => {
		handleWindowResize()
		window.addEventListener('resize', handleWindowResize)
		return () => window.removeEventListener('resize', handleWindowResize)
	}, [])

	return [width, height]
}
