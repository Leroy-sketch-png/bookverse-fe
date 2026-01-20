'use client'

import {
	NavigationMenu,
	NavigationMenuItem,
	NavigationMenuList,
} from '@/components/ui/navigation-menu'
import { useScrollSpy } from '@/hooks/use-scroll-spy'
import { useEffect, useRef } from 'react'

export function BookverseNavbar() {
	const tabs = [
		{ title: 'Home', id: 'home' },
		{ title: 'About', id: 'about' },
		{ title: 'Categories', id: 'categories' },
		{ title: 'Contact', id: 'contact' },
	]

	const activeId = useScrollSpy(tabs.map(t => t.id))

	const listRef = useRef<HTMLUListElement>(null)
	const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({})
	const indicatorRef = useRef<HTMLSpanElement>(null)

	const moveIndicator = (id: string) => {
		const el = itemRefs.current[id]
		const indicator = indicatorRef.current
		const list = listRef.current

		if (!el || !indicator || !list) return

		const elRect = el.getBoundingClientRect()
		const listRect = list.getBoundingClientRect()

		indicator.style.width = `${elRect.width}px`
		indicator.style.transform = `translateX(${elRect.left - listRect.left}px)`
	}

	// Update indicator when active section changes (scroll)
	useEffect(() => {
		if (activeId) moveIndicator(activeId)
	}, [activeId])

	const scrollTo = (id: string) => {
		document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
	}

	return (
		<NavigationMenu>
			<NavigationMenuList
				ref={listRef}
				className='relative flex gap-2'
				onMouseLeave={() => activeId && moveIndicator(activeId)}
			>
				{tabs.map(tab => (
					<NavigationMenuItem key={tab.id}>
						<button
							type='button'
							ref={el => {
								itemRefs.current[tab.id] = el
							}}
							onClick={() => scrollTo(tab.id)}
							onMouseEnter={() => moveIndicator(tab.id)}
							className={`px-4 py-2 text-sm font-medium transition-colors cursor-pointer
    ${
			activeId === tab.id
				? 'text-burgundy'
				: 'text-walnut hover:text-charcoal'
	}`}
						>
							{tab.title}
						</button>
					</NavigationMenuItem>
				))}

				<span
					ref={indicatorRef}
					className='absolute bottom-0 left-0 h-0.5 rounded-full
            bg-burgundy transition-all duration-300'
				/>
			</NavigationMenuList>
		</NavigationMenu>
	)
}
