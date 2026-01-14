'use client'

import { Button } from '@/components/ui/button'
import routes from '@/configs/routes'
import { ApplicationStatus } from '@/lib/@types'
import {
	AlertCircle,
	CheckCircle2,
	Clock,
	FileSearch,
	RefreshCw,
	XCircle,
	Send,
	Eye,
	Award,
} from 'lucide-react'
import Link from 'next/link'

interface ProApplicationStatusProps {
	status: ApplicationStatus
	businessName: string
	submittedAt: string
	reviewStartedAt?: string
	reviewedAt?: string
	reason?: string
	canReapplyAfter?: string
	onReapply?: () => void
}

const statusConfig: Record<
	ApplicationStatus,
	{
		icon: typeof Clock
		color: string
		bgColor: string
		borderColor: string
		title: string
		description: string
	}
> = {
	PENDING: {
		icon: Clock,
		color: 'text-yellow-600',
		bgColor: 'bg-yellow-50',
		borderColor: 'border-yellow-200',
		title: 'Application Submitted',
		description: 'Your PRO seller application is in the queue for review.',
	},
	UNDER_REVIEW: {
		icon: FileSearch,
		color: 'text-burgundy',
		bgColor: 'bg-parchment',
		borderColor: 'border-linen',
		title: 'Under Review',
		description:
			'Our team is currently reviewing your application. This usually takes 2-3 business days.',
	},
	APPROVED: {
		icon: CheckCircle2,
		color: 'text-success',
		bgColor: 'bg-success/10',
		borderColor: 'border-success/20',
		title: 'Congratulations! 🎉',
		description:
			"Your PRO seller application has been approved! You now have access to all PRO features.",
	},
	REJECTED: {
		icon: XCircle,
		color: 'text-error',
		bgColor: 'bg-error/10',
		borderColor: 'border-error/20',
		title: 'Application Not Approved',
		description:
			'Unfortunately, your application was not approved at this time.',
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
						<p className='text-walnut'>{config.description}</p>
					</div>
				</div>
			</div>

			{/* Progress Timeline */}
			<div className='bg-white rounded-lg border border-linen p-6'>
				<h4 className='font-semibold text-charcoal mb-6'>Application Progress</h4>
				
				<div className='relative'>
					{/* Progress Line */}
					<div className='absolute left-[18px] top-6 bottom-6 w-0.5 bg-linen' />
					
					{/* Step 1: Submitted */}
					<div className='relative flex gap-4 pb-8'>
						<div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
							status !== 'REJECTED' ? 'bg-success/10 text-success' : 'bg-error/10 text-error'
						}`}>
							<Send className='w-4 h-4' />
						</div>
						<div className='flex-1 pt-1'>
							<div className='flex items-center justify-between'>
								<p className='font-medium text-charcoal'>Application Submitted</p>
								<span className='text-xs text-stone'>{formatDate(submittedAt)}</span>
							</div>
							<p className='text-sm text-stone mt-0.5'>Your application has been received</p>
						</div>
					</div>
					
					{/* Step 2: Under Review */}
					<div className='relative flex gap-4 pb-8'>
						<div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
							status === 'UNDER_REVIEW' 
								? 'bg-parchment text-burgundy ring-4 ring-linen' 
								: status === 'APPROVED'
									? 'bg-success/10 text-success'
									: status === 'REJECTED'
										? 'bg-error/10 text-error'
										: 'bg-linen text-stone'
						}`}>
							<Eye className='w-4 h-4' />
						</div>
						<div className='flex-1 pt-1'>
							<div className='flex items-center justify-between'>
								<p className={`font-medium ${
									status === 'PENDING' ? 'text-stone' : 'text-charcoal'
								}`}>Under Review</p>
								{reviewStartedAt && (
									<span className='text-xs text-stone'>{formatDate(reviewStartedAt)}</span>
								)}
							</div>
							<p className={`text-sm mt-0.5 ${
								status === 'PENDING' ? 'text-stone' : 'text-walnut'
							}`}>
								{status === 'PENDING' 
									? 'Waiting in queue (typically 2-3 business days)'
									: status === 'UNDER_REVIEW'
										? 'Our team is reviewing your documents'
										: 'Review completed'
								}
							</p>
							{status === 'UNDER_REVIEW' && (
								<div className='mt-2 flex items-center gap-2'>
									<div className='flex gap-1'>
										<span className='w-2 h-2 rounded-full bg-burgundy animate-pulse' />
										<span className='w-2 h-2 rounded-full bg-burgundy animate-pulse delay-100' />
										<span className='w-2 h-2 rounded-full bg-burgundy animate-pulse delay-200' />
									</div>
									<span className='text-xs text-burgundy'>In progress</span>
								</div>
							)}
						</div>
					</div>
					
					{/* Step 3: Decision */}
					<div className='relative flex gap-4'>
						<div className={`w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
							status === 'APPROVED' 
								? 'bg-success/10 text-success ring-4 ring-success/5' 
								: status === 'REJECTED'
									? 'bg-error/10 text-error ring-4 ring-error/5'
									: 'bg-linen text-stone'
						}`}>
							{status === 'REJECTED' ? (
								<XCircle className='w-4 h-4' />
							) : (
								<Award className='w-4 h-4' />
							)}
						</div>
						<div className='flex-1 pt-1'>
							<div className='flex items-center justify-between'>
								<p className={`font-medium ${
									status === 'APPROVED' 
										? 'text-success' 
										: status === 'REJECTED'
											? 'text-error'
											: 'text-stone'
								}`}>
									{status === 'APPROVED' 
										? 'Approved! 🎉' 
										: status === 'REJECTED'
											? 'Not Approved'
											: 'Decision'
									}
								</p>
								{reviewedAt && (
									<span className='text-xs text-stone'>{formatDate(reviewedAt)}</span>
								)}
							</div>
							<p className={`text-sm mt-0.5 ${
								status === 'APPROVED' || status === 'REJECTED' ? 'text-walnut' : 'text-stone'
							}`}>
								{status === 'APPROVED' 
									? 'Welcome to PRO! Access all premium features now'
									: status === 'REJECTED'
										? 'See details below for next steps'
										: 'Pending review completion'
								}
							</p>
						</div>
					</div>
				</div>
				
				{/* Estimated Timeline for Pending */}
				{status === 'PENDING' && (
					<div className='mt-6 pt-4 border-t border-linen'>
						<div className='flex items-center gap-2 text-sm text-stone'>
							<Clock className='w-4 h-4' />
							<span>Estimated decision: <strong className='text-walnut'>2-3 business days</strong></span>
						</div>
					</div>
				)}
			</div>

			{/* Application Details */}
			<div className='bg-parchment rounded-lg p-6 space-y-4'>
				<h4 className='font-semibold text-charcoal'>Application Details</h4>

				<div className='grid gap-3 text-sm'>
					<div className='flex justify-between'>
						<span className='text-stone'>Business Name</span>
						<span className='font-medium'>{businessName}</span>
					</div>
					<div className='flex justify-between'>
						<span className='text-stone'>Submitted</span>
						<span className='font-medium'>{formatDate(submittedAt)}</span>
					</div>
					{reviewStartedAt && (
						<div className='flex justify-between'>
							<span className='text-stone'>Review Started</span>
							<span className='font-medium'>{formatDate(reviewStartedAt)}</span>
						</div>
					)}
					{reviewedAt && (
						<div className='flex justify-between'>
							<span className='text-stone'>Decision Date</span>
							<span className='font-medium'>{formatDate(reviewedAt)}</span>
						</div>
					)}
					<div className='flex justify-between'>
						<span className='text-stone'>Status</span>
						<span
							className={`font-medium capitalize ${config.color}`}
						>
							{status.replace('_', ' ')}
						</span>
					</div>
				</div>
			</div>

			{/* Rejection Reason */}
			{status === 'REJECTED' && reason && (
				<div className='bg-error/10 border border-error/20 rounded-lg p-4'>
					<h4 className='font-semibold text-error mb-2'>Reason</h4>
					<p className='text-error/80 text-sm'>{reason}</p>
				</div>
			)}

			{/* Reapply Section */}
			{status === 'REJECTED' && (
				<div className='space-y-3'>
					{canReapplyNow ? (
						<Button onClick={onReapply} className='w-full' size='lg'>
							<RefreshCw className='h-4 w-4 mr-2' />
							Submit New Application
						</Button>
					) : canReapplyAfter ? (
						<div className='text-center text-stone text-sm'>
							You can reapply after {formatDate(canReapplyAfter)}
						</div>
					) : null}
				</div>
			)}

			{/* Approved CTA */}
			{status === 'APPROVED' && (
				<Link href={routes.seller.dashboard}>
					<Button className='w-full' size='lg'>
						Go to PRO Dashboard
					</Button>
				</Link>
			)}

			{/* Pending/Under Review Info */}
			{(status === 'PENDING' || status === 'UNDER_REVIEW') && (
				<div className='text-center text-stone text-sm'>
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
