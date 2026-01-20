'use client'

import {
	Dialog,
	DialogContent,
	DialogTitle,
} from '@/components/ui/dialog'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import { X, ZoomIn, ZoomOut } from 'lucide-react'
import Image from 'next/image'
import { useState } from 'react'

interface ImageLightboxProps {
	src: string
	alt: string
	children: React.ReactNode
}

export function ImageLightbox({ src, alt, children }: ImageLightboxProps) {
	const [open, setOpen] = useState(false)
	const [zoom, setZoom] = useState(1)

	const handleZoomIn = () => setZoom(z => Math.min(z + 0.25, 3))
	const handleZoomOut = () => setZoom(z => Math.max(z - 0.25, 0.5))
	const handleReset = () => setZoom(1)

	return (
		<Dialog open={open} onOpenChange={(isOpen) => {
			setOpen(isOpen)
			if (!isOpen) setZoom(1)
		}}>
			<button
				onClick={() => setOpen(true)}
				className='cursor-zoom-in group relative'
				type='button'
			>
				{children}
				{/* Hover overlay */}
				<div className='absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors rounded flex items-center justify-center'>
					<ZoomIn className='w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg' />
				</div>
			</button>

			<DialogContent className='max-w-[95vw] max-h-[95vh] p-0 bg-black/95 border-none overflow-hidden'>
				<VisuallyHidden>
					<DialogTitle>{alt}</DialogTitle>
				</VisuallyHidden>
				
				{/* Controls */}
				<div className='absolute top-4 right-4 z-10 flex items-center gap-2'>
					<button
						type='button'
						onClick={handleZoomOut}
						className='p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors'
						title='Zoom out'
						aria-label='Zoom out'
					>
						<ZoomOut className='w-5 h-5' />
					</button>
					<button
						type='button'
						onClick={handleReset}
						className='px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm transition-colors'
						title='Reset zoom'
						aria-label='Reset zoom to 100%'
					>
						{Math.round(zoom * 100)}%
					</button>
					<button
						type='button'
						onClick={handleZoomIn}
						className='p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors'
						title='Zoom in'
						aria-label='Zoom in'
					>
						<ZoomIn className='w-5 h-5' />
					</button>
					<button
						type='button'
						onClick={() => setOpen(false)}
						className='p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors ml-2'
						title='Close'
						aria-label='Close lightbox'
					>
						<X className='w-5 h-5' />
					</button>
				</div>

				{/* Image container */}
				<div 
					className='w-full h-[90vh] flex items-center justify-center overflow-auto'
					onClick={(e) => {
						if (e.target === e.currentTarget) setOpen(false)
					}}
				>
					<div 
						className='transition-transform duration-200'
						style={{ transform: `scale(${zoom})` }}
					>
						<Image
							src={src}
							alt={alt}
							width={800}
							height={1200}
							className='max-w-none object-contain'
							priority
						/>
					</div>
				</div>
			</DialogContent>
		</Dialog>
	)
}
