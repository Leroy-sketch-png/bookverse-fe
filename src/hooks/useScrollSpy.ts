'use client'

import { useEffect, useState } from 'react'

export function useScrollSpy(sectionIds: string[], offset = 120) {
	const [activeId, setActiveId] = useState(sectionIds[0])

	useEffect(() => {
		const handler = () => {
			const scrollY = window.scrollY + offset

			for (let i = sectionIds.length - 1; i >= 0; i--) {
				const id = sectionIds[i]
				const el = document.getElementById(id)
				if (el && el.offsetTop <= scrollY) {
					setActiveId(id)
					break
				}
			}
		}

		window.addEventListener('scroll', handler)
		handler()

		return () => window.removeEventListener('scroll', handler)
	}, [sectionIds, offset])

	return activeId
}
