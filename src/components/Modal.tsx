'use client'

import { ReactNode } from 'react'
import { Transition } from '@headlessui/react'
import { X } from 'lucide-react'

interface ModalProps {
	isOpen: boolean
	onClose: () => void
	title?: string
	children: ReactNode
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
	return (
		<Transition show={isOpen}>
			<div className='fixed inset-0 z-50 flex items-center justify-center bg-black/40 transition-opacity'>
				<Transition.Child
					enter='transition ease-out duration-200'
					enterFrom='opacity-0 scale-95'
					enterTo='opacity-100 scale-100'
					leave='transition ease-in duration-150'
					leaveFrom='opacity-100 scale-100'
					leaveTo='opacity-0 scale-95'
				>
					<div className='bg-white rounded-2xl shadow-lg max-w-md w-full p-6 relative'>
						{title && <h2 className='text-lg font-semibold mb-4'>{title}</h2>}

						<div>{children}</div>

						<button
							onClick={onClose}
							className='absolute top-3 right-3 text-gray-500 hover:text-gray-700
                            cursor-pointer'
						>
							<X className='w-5 h-5 select-none cursor-pointer' />
						</button>
					</div>
				</Transition.Child>
			</div>
		</Transition>
	)
}

export default Modal
