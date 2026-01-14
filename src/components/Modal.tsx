'use client'

import { Fragment, ReactNode, useEffect } from 'react'
import { Transition } from '@headlessui/react'
import { X } from 'lucide-react'
import { createPortal } from 'react-dom'

interface ModalProps {
	isOpen: boolean
	onClose: () => void
	title?: string
	children: ReactNode
	maxWidth?: 'sm' | 'md' | 'lg'
}

const widthMap = {
	sm: 'max-w-sm',
	md: 'max-w-md',
	lg: 'max-w-lg',
}

const Modal = ({
	isOpen,
	onClose,
	title,
	children,
	maxWidth = 'md',
}: ModalProps) => {
	/* ===== LOCK SCROLL ===== */
	useEffect(() => {
		if (!isOpen) return

		// chỉ lock scroll, không set paddingRight
		document.body.style.overflow = 'hidden'

		return () => {
			document.body.style.overflow = ''
		}
	}, [isOpen])

	/* ===== ESC TO CLOSE ===== */
	useEffect(() => {
		if (!isOpen) return

		const handleEsc = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose()
		}

		window.addEventListener('keydown', handleEsc)
		return () => window.removeEventListener('keydown', handleEsc)
	}, [isOpen, onClose])

	if (typeof window === 'undefined') return null

	return createPortal(
		<Transition appear show={isOpen} as={Fragment}>
			{/* ===== OVERLAY ===== */}
			<Transition.Child
				as={Fragment}
				enter='transition-opacity duration-200'
				enterFrom='opacity-0'
				enterTo='opacity-100'
				leave='transition-opacity duration-150'
				leaveFrom='opacity-100'
				leaveTo='opacity-0'
			>
				<div className='fixed inset-0 bg-black/40 z-[9998]' onClick={onClose} />
			</Transition.Child>

			{/* ===== MODAL ===== */}
			<Transition.Child
				as={Fragment}
				enter='transition ease-out duration-200'
				enterFrom='opacity-0 scale-95'
				enterTo='opacity-100 scale-100'
				leave='transition ease-in duration-150'
				leaveFrom='opacity-100 scale-100'
				leaveTo='opacity-0 scale-95'
			>
				<div className='fixed inset-0 z-[9999] flex items-center justify-center p-4'>
					<div
						onClick={e => e.stopPropagation()}
						className={`bg-white rounded shadow-literary-lg w-full ${widthMap[maxWidth]} relative`}
						style={{ scrollbarGutter: 'stable' }} // giữ chỗ scrollbar, tránh nhảy layout
					>
						{/* ===== HEADER ===== */}
						<div className='px-6 pt-6 pb-4 border-b border-linen min-h-16 flex items-center'>
							{title && <h2 className='text-lg font-semibold font-serif text-charcoal'>{title}</h2>}
						</div>

						{/* ===== CONTENT ===== */}
						<div className='px-6 py-4'>{children}</div>

						{/* ===== CLOSE BUTTON ===== */}
						<button
							onClick={onClose}
							className='absolute top-4 right-4 text-walnut hover:text-charcoal'
							aria-label='Close modal'
						>
							<X className='w-5 h-5' />
						</button>
					</div>
				</div>
			</Transition.Child>
		</Transition>,
		document.body,
	)
}

export default Modal
