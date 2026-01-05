'use client'

import { Button } from '@/components/ui/button'
import routes from '@/configs/routes'
import { ProApplicationStatus as StatusType } from '@/lib/@types'
import {
	AlertCircle,
	CheckCircle2,
	Clock,
	FileSearch,
	RefreshCw,
	XCircle,
} from 'lucide-react'
import Link from 'next/link'

interface ProApplicationStatusProps {
	status: StatusType
	businessName: string
	submittedAt: string
	reviewStartedAt?: string
	reviewedAt?: string
	reason?: string
	canReapplyAfter?: string
	onReapply?: () => void
}

const statusConfig = {
	pending: {
		icon: Clock,
		color: 'text-yellow-600',
		bgColor: 'bg-yellow-50',
		borderColor: 'border-yellow-200',
		title: 'Application Submitted',
		description: 'Your PRO seller application is in the queue for review.',
	},
	under_review: {
		icon: FileSearch,
		color: 'text-blue-600',
		bgColor: 'bg-blue-50',
		borderColor: 'border-blue-200',
		title: 'Under Review',
		description:
			'Our team is currently reviewing your application. This usually takes 2-3 business days.',
	},
	approved: {
		icon: CheckCircle2,
		color: 'text-green-600',
		bgColor: 'bg-green-50',
		borderColor: 'border-green-200',
		title: 'Congratulations! 🎉',
		description:
			"Your PRO seller application has been approved! You now have access to all PRO features.",
	},
	rejected: {
		icon: XCircle,
		color: 'text-red-600',
		bgColor: 'bg-red-50',
		borderColor: 'border-red-200',
		title: 'Application Not Approved',
		description:
			'Unfortunately, your application was not approved at this time.',
	},
	additional_info_needed: {
		icon: AlertCircle,
		color: 'text-orange-600',
		bgColor: 'bg-orange-50',
		borderColor: 'border-orange-200',
		title: 'Additional Information Required',
		description:
			'We need more information to process your application. Please check your email for details.',
	},
}

function formatDate(dateStr: string): string {
	return new Date(dateStr).toLocaleDateString('en-US', {
		year: 'numeric',
		month: 'long',
		day: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
	})
}

export default function ProApplicationStatus({
	status,
	businessName,
	submittedAt,
	reviewStartedAt,
	reviewedAt,
	reason,
	canReapplyAfter,
	onReapply,
}: ProApplicationStatusProps) {
	const config = statusConfig[status]
	const Icon = config.icon

	const canReapplyNow = canReapplyAfter
		? new Date(canReapplyAfter) <= new Date()
		: false

	return (
		<div className='space-y-6'>
			{/* Status Card */}
			<div
				className={`${config.bgColor} ${config.borderColor} border rounded-lg p-6`}
			>
				<div className='flex items-start gap-4'>
					<div className={`p-3 rounded-full ${config.bgColor}`}>
						<Icon className={`h-8 w-8 ${config.color}`} />
					</div>
					<div className='flex-1'>
						<h3 className={`text-xl font-semibold ${config.color} mb-1`}>
							{config.title}
						</h3>
						<p className='text-gray-600'>{config.description}</p>
					</div>
				</div>
			</div>

			{/* Application Details */}
			<div className='bg-gray-50 rounded-lg p-6 space-y-4'>
				<h4 className='font-semibold text-gray-900'>Application Details</h4>

				<div className='grid gap-3 text-sm'>
					<div className='flex justify-between'>
						<span className='text-gray-500'>Business Name</span>
						<span className='font-medium'>{businessName}</span>
					</div>
					<div className='flex justify-between'>
						<span className='text-gray-500'>Submitted</span>
						<span className='font-medium'>{formatDate(submittedAt)}</span>
					</div>
					{reviewStartedAt && (
						<div className='flex justify-between'>
							<span className='text-gray-500'>Review Started</span>
							<span className='font-medium'>{formatDate(reviewStartedAt)}</span>
						</div>
					)}
					{reviewedAt && (
						<div className='flex justify-between'>
							<span className='text-gray-500'>Decision Date</span>
							<span className='font-medium'>{formatDate(reviewedAt)}</span>
						</div>
					)}
					<div className='flex justify-between'>
						<span className='text-gray-500'>Status</span>
						<span
							className={`font-medium capitalize ${config.color}`}
						>
							{status.replace('_', ' ')}
						</span>
					</div>
				</div>
			</div>

			{/* Rejection Reason */}
			{status === 'rejected' && reason && (
				<div className='bg-red-50 border border-red-200 rounded-lg p-4'>
					<h4 className='font-semibold text-red-800 mb-2'>Reason</h4>
					<p className='text-red-700 text-sm'>{reason}</p>
				</div>
			)}

			{/* Reapply Section */}
			{status === 'rejected' && (
				<div className='space-y-3'>
					{canReapplyNow ? (
						<Button onClick={onReapply} className='w-full' size='lg'>
							<RefreshCw className='h-4 w-4 mr-2' />
							Submit New Application
						</Button>
					) : canReapplyAfter ? (
						<div className='text-center text-gray-500 text-sm'>
							You can reapply after {formatDate(canReapplyAfter)}
						</div>
					) : null}
				</div>
			)}

			{/* Approved CTA */}
			{status === 'approved' && (
				<Link href={routes.seller.dashboard}>
					<Button className='w-full' size='lg'>
						Go to PRO Dashboard
					</Button>
				</Link>
			)}

			{/* Pending/Under Review Info */}
			{(status === 'pending' || status === 'under_review') && (
				<div className='text-center text-gray-500 text-sm'>
					<p>We&apos;ll notify you by email when we have an update.</p>
					<p className='mt-1'>
						Questions?{' '}
						<a
							href='mailto:support@bookverse.vn'
							className='text-orange-600 hover:underline'
						>
							Contact Support
						</a>
					</p>
				</div>
			)}
		</div>
	)
}
