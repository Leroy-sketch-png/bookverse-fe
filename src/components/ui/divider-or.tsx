import React from 'react'

export type DividerOrProps = {
	children?: React.ReactNode
	className?: string
	bgClass?: string
	lineClassName?: string
	textClassName?: string
}

const DividerOr: React.FC<DividerOrProps> = ({
	children = 'Or',
	className = '',
	bgClass = 'bg-white',
	lineClassName = 'h-px bg-slate-200',
	textClassName = 'text-sm text-slate-500 font-medium',
}) => {
	return (
		<div className={`flex items-center ${className}`}>
			<div className={`flex-1 ${lineClassName}`} />

			<span
				className={`mx-3 py-0.5 rounded-full ${bgClass} ${textClassName}`}
				aria-hidden
			>
				{children}
			</span>

			<div className={`flex-1 ${lineClassName}`} />
		</div>
	)
}

export default DividerOr
