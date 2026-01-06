'use client'

import { useState } from 'react'
import {
	useProApplications,
	useApproveProApplication,
	useRejectProApplication,
} from '@/hooks/use-admin'
import { ProApplicationDetail, ProApplicationsParams } from '@/lib/@types'
import { ApplicationStatus } from '@/lib/enums'
import {
	CheckCircle,
	XCircle,
	Clock,
	FileText,
	Building,
	Phone,
	Mail,
	Calendar,
	Loader2,
	AlertTriangle,
	ChevronDown,
	ChevronUp,
	ExternalLink,
} from 'lucide-react'
import Image from 'next/image'

export default function ProApplicationsTab() {
	const [params, setParams] = useState<ProApplicationsParams>({
		status: 'PENDING',
		page: 1,
		limit: 10,
	})

	const { data, isLoading, error } = useProApplications(params)
	const [expandedId, setExpandedId] = useState<number | null>(null)
	const [rejectingId, setRejectingId] = useState<number | null>(null)
	const [rejectReason, setRejectReason] = useState('')

	const approveMutation = useApproveProApplication()
	const rejectMutation = useRejectProApplication()

	const handleStatusFilter = (status: ApplicationStatus | 'all') => {
		setParams(prev => ({ ...prev, status, page: 1 }))
	}

	const handleApprove = (id: number) => {
		approveMutation.mutate({ applicationId: id })
	}

	const handleReject = (id: number) => {
		if (!rejectReason.trim()) return
		rejectMutation.mutate(
			{ applicationId: id, request: { notes: rejectReason } },
			{
				onSuccess: () => {
					setRejectingId(null)
					setRejectReason('')
				},
			},
		)
	}

	if (isLoading) {
		return (
			<div className='flex items-center justify-center py-20'>
				<Loader2 className='w-8 h-8 animate-spin text-slate-400' />
			</div>
		)
	}

	if (error) {
		return (
			<div className='bg-red-500/10 border border-red-500/20 rounded-xl p-6 text-center'>
				<AlertTriangle className='w-8 h-8 text-red-400 mx-auto mb-3' />
				<p className='text-red-400'>Failed to load PRO applications</p>
			</div>
		)
	}

	const applications = data?.result?.data || []
	const meta = data?.result?.meta

	return (
		<div className='space-y-6'>
			{/* Filters */}
			<div className='flex flex-wrap gap-2'>
				{(['all', 'PENDING', 'APPROVED', 'REJECTED'] as const).map(status => (
					<button
						key={status}
						onClick={() => handleStatusFilter(status)}
						className={`
              px-4 py-2 rounded-lg text-sm font-medium transition-colors
              ${
								params.status === status
									? 'bg-sky-500 text-white'
									: 'bg-slate-800 text-slate-300 hover:bg-slate-700'
							}
            `}
					>
						{status === 'all' ? 'All' : status}
					</button>
				))}
			</div>

			{/* Applications List */}
			{applications.length === 0 ? (
				<div className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-12 text-center'>
					<FileText className='w-12 h-12 text-slate-500 mx-auto mb-4' />
					<p className='text-slate-400'>No applications found</p>
				</div>
			) : (
				<div className='space-y-4'>
					{applications.map(app => (
						<ApplicationCard
							key={app.id}
							application={app}
							isExpanded={expandedId === app.id}
							onToggle={() =>
								setExpandedId(expandedId === app.id ? null : app.id)
							}
							onApprove={() => handleApprove(app.id)}
							isApproving={approveMutation.isPending}
							isRejecting={rejectingId === app.id}
							onStartReject={() => setRejectingId(app.id)}
							onCancelReject={() => {
								setRejectingId(null)
								setRejectReason('')
							}}
							rejectReason={rejectReason}
							onRejectReasonChange={setRejectReason}
							onConfirmReject={() => handleReject(app.id)}
							isSubmittingReject={rejectMutation.isPending}
						/>
					))}
				</div>
			)}

			{/* Pagination */}
			{meta && meta.totalPages > 1 && (
				<div className='flex justify-center gap-2'>
					<button
						onClick={() => setParams(p => ({ ...p, page: (p.page || 1) - 1 }))}
						disabled={!meta.hasPrev}
						className='px-4 py-2 rounded-lg bg-slate-800 text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700'
					>
						Previous
					</button>
					<span className='px-4 py-2 text-slate-400'>
						Page {meta.page} of {meta.totalPages}
					</span>
					<button
						onClick={() => setParams(p => ({ ...p, page: (p.page || 1) + 1 }))}
						disabled={!meta.hasNext}
						className='px-4 py-2 rounded-lg bg-slate-800 text-slate-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-700'
					>
						Next
					</button>
				</div>
			)}
		</div>
	)
}

interface ApplicationCardProps {
	application: ProApplicationDetail
	isExpanded: boolean
	onToggle: () => void
	onApprove: () => void
	isApproving: boolean
	isRejecting: boolean
	onStartReject: () => void
	onCancelReject: () => void
	rejectReason: string
	onRejectReasonChange: (value: string) => void
	onConfirmReject: () => void
	isSubmittingReject: boolean
}

function ApplicationCard({
	application,
	isExpanded,
	onToggle,
	onApprove,
	isApproving,
	isRejecting,
	onStartReject,
	onCancelReject,
	rejectReason,
	onRejectReasonChange,
	onConfirmReject,
	isSubmittingReject,
}: ApplicationCardProps) {
	const statusColors = {
		PENDING: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
		APPROVED: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
		REJECTED: 'bg-red-500/10 text-red-400 border-red-500/20',
	}

	const StatusIcon =
		application.status === 'APPROVED'
			? CheckCircle
			: application.status === 'REJECTED'
				? XCircle
				: Clock

	return (
		<div className='bg-slate-800/50 border border-slate-700/50 rounded-xl overflow-hidden'>
			{/* Header - Always visible */}
			<div
				className='p-4 flex items-center justify-between cursor-pointer hover:bg-slate-800/80 transition-colors'
				onClick={onToggle}
			>
				<div className='flex items-center gap-4'>
					<div className='w-12 h-12 bg-slate-700 rounded-full flex items-center justify-center text-white font-bold'>
						{application.username.charAt(0).toUpperCase()}
					</div>
					<div>
						<div className='flex items-center gap-2'>
							<h3 className='font-semibold text-white'>
								{application.businessName}
							</h3>
							<span
								className={`px-2 py-0.5 rounded-full text-xs font-medium border ${statusColors[application.status]}`}
							>
								<StatusIcon className='w-3 h-3 inline mr-1' />
								{application.status}
							</span>
						</div>
						<p className='text-sm text-slate-400'>
							@{application.username} · {application.email}
						</p>
					</div>
				</div>
				<div className='flex items-center gap-4'>
					<span className='text-xs text-slate-500'>
						Submitted{' '}
						{new Date(application.submittedAt).toLocaleDateString('en-US', {
							month: 'short',
							day: 'numeric',
							year: 'numeric',
						})}
					</span>
					{isExpanded ? (
						<ChevronUp className='w-5 h-5 text-slate-400' />
					) : (
						<ChevronDown className='w-5 h-5 text-slate-400' />
					)}
				</div>
			</div>

			{/* Expanded Content */}
			{isExpanded && (
				<div className='border-t border-slate-700/50 p-6 space-y-6'>
					{/* Business Details Grid */}
					<div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
						<div className='space-y-4'>
							<h4 className='text-sm font-semibold text-slate-300 uppercase tracking-wide'>
								Business Information
							</h4>
							<div className='space-y-3'>
								<DetailRow
									icon={Building}
									label='Business Name'
									value={application.businessName}
								/>
								<DetailRow
									icon={Mail}
									label='Email'
									value={application.email}
								/>
								<DetailRow
									icon={Phone}
									label='Phone'
									value={application.businessPhone}
								/>
								<DetailRow
									icon={FileText}
									label='Tax ID'
									value={application.taxId}
								/>
								{application.businessLicenseNumber && (
									<DetailRow
										icon={FileText}
										label='License #'
										value={application.businessLicenseNumber}
									/>
								)}
							</div>
						</div>

						<div className='space-y-4'>
							<h4 className='text-sm font-semibold text-slate-300 uppercase tracking-wide'>
								Experience
							</h4>
							<div className='space-y-3'>
								{application.yearsInBusiness !== undefined && (
									<DetailRow
										icon={Calendar}
										label='Years in Business'
										value={`${application.yearsInBusiness} years`}
									/>
								)}
								{application.monthlyInventory !== undefined && (
									<DetailRow
										icon={FileText}
										label='Monthly Inventory'
										value={`${application.monthlyInventory} items`}
									/>
								)}
								<div>
									<p className='text-xs text-slate-500 mb-1'>
										Business Address
									</p>
									<p className='text-sm text-white'>
										{application.businessAddress}
									</p>
								</div>
							</div>
						</div>
					</div>

					{/* Description */}
					<div>
						<h4 className='text-sm font-semibold text-slate-300 uppercase tracking-wide mb-2'>
							Business Description
						</h4>
						<p className='text-sm text-slate-400 bg-slate-900/50 p-4 rounded-lg'>
							{application.businessDescription}
						</p>
					</div>

					{/* Documents */}
					{application.documentUrls && application.documentUrls.length > 0 && (
						<div>
							<h4 className='text-sm font-semibold text-slate-300 uppercase tracking-wide mb-2'>
								Uploaded Documents
							</h4>
							<div className='flex flex-wrap gap-2'>
								{application.documentUrls.map((url, idx) => (
									<a
										key={idx}
										href={url}
										target='_blank'
										rel='noopener noreferrer'
										className='inline-flex items-center gap-2 px-3 py-2 bg-slate-900/50 rounded-lg text-sm text-sky-400 hover:text-sky-300 hover:bg-slate-900 transition-colors'
									>
										<FileText className='w-4 h-4' />
										Document {idx + 1}
										<ExternalLink className='w-3 h-3' />
									</a>
								))}
							</div>
						</div>
					)}

					{/* Review Notes (if reviewed) */}
					{application.reviewNotes && (
						<div className='bg-slate-900/50 p-4 rounded-lg'>
							<h4 className='text-sm font-semibold text-slate-300 mb-2'>
								Review Notes
							</h4>
							<p className='text-sm text-slate-400'>
								{application.reviewNotes}
							</p>
							{application.reviewedAt && (
								<p className='text-xs text-slate-500 mt-2'>
									Reviewed on{' '}
									{new Date(application.reviewedAt).toLocaleDateString()}
								</p>
							)}
						</div>
					)}

					{/* Actions (only for PENDING) */}
					{application.status === 'PENDING' && (
						<div className='pt-4 border-t border-slate-700/50'>
							{isRejecting ? (
								<div className='space-y-3'>
									<textarea
										value={rejectReason}
										onChange={e => onRejectReasonChange(e.target.value)}
										placeholder='Enter rejection reason...'
										className='w-full px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-red-500 resize-none'
										rows={3}
									/>
									<div className='flex gap-3'>
										<button
											onClick={onConfirmReject}
											disabled={!rejectReason.trim() || isSubmittingReject}
											className='px-4 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2'
										>
											{isSubmittingReject && (
												<Loader2 className='w-4 h-4 animate-spin' />
											)}
											Confirm Rejection
										</button>
										<button
											onClick={onCancelReject}
											className='px-4 py-2 bg-slate-700 text-white rounded-lg font-medium hover:bg-slate-600'
										>
											Cancel
										</button>
									</div>
								</div>
							) : (
								<div className='flex gap-3'>
									<button
										onClick={onApprove}
										disabled={isApproving}
										className='px-6 py-2 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600 disabled:opacity-50 flex items-center gap-2'
									>
										{isApproving && (
											<Loader2 className='w-4 h-4 animate-spin' />
										)}
										<CheckCircle className='w-4 h-4' />
										Approve Application
									</button>
									<button
										onClick={onStartReject}
										className='px-6 py-2 bg-red-500/10 text-red-400 border border-red-500/20 rounded-lg font-medium hover:bg-red-500/20 flex items-center gap-2'
									>
										<XCircle className='w-4 h-4' />
										Reject
									</button>
								</div>
							)}
						</div>
					)}
				</div>
			)}
		</div>
	)
}

function DetailRow({
	icon: Icon,
	label,
	value,
}: {
	icon: typeof Building
	label: string
	value: string
}) {
	return (
		<div className='flex items-center gap-3'>
			<Icon className='w-4 h-4 text-slate-500' />
			<div>
				<p className='text-xs text-slate-500'>{label}</p>
				<p className='text-sm text-white'>{value}</p>
			</div>
		</div>
	)
}
