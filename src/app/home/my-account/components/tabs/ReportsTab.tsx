'use client'

import { format } from 'date-fns'
import { useState } from 'react'
import { FileWarning, ChevronLeft, ChevronRight, AlertCircle, CheckCircle2, Clock, XCircle } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

import { useMyReports, useMyDisputes } from '@/hooks/use-moderation'

const PAGE_SIZE = 10

export default function ReportsTab() {
	const [reportsPage, setReportsPage] = useState(1)
	const [disputesPage, setDisputesPage] = useState(1)

	const { data: reportsData, isLoading: reportsLoading } = useMyReports(reportsPage, PAGE_SIZE)
	const { data: disputesData, isLoading: disputesLoading } = useMyDisputes(disputesPage, PAGE_SIZE)

	const statusIcon = (status: string) => {
		switch (status) {
			case 'OPEN':
			case 'PENDING':
				return <Clock className='w-4 h-4 text-amber-500' />
			case 'UNDER_REVIEW':
			case 'IN_PROGRESS':
				return <AlertCircle className='w-4 h-4 text-blue-500' />
			case 'RESOLVED':
			case 'ACTION_TAKEN':
				return <CheckCircle2 className='w-4 h-4 text-green-500' />
			case 'DISMISSED':
			case 'CLOSED':
			case 'NO_ACTION':
				return <XCircle className='w-4 h-4 text-slate-400' />
			default:
				return <Clock className='w-4 h-4 text-slate-400' />
		}
	}

	const statusBadgeVariant = (status: string) => {
		switch (status) {
			case 'OPEN':
			case 'PENDING':
				return 'outline'
			case 'UNDER_REVIEW':
			case 'IN_PROGRESS':
				return 'secondary'
			case 'RESOLVED':
			case 'ACTION_TAKEN':
				return 'default'
			case 'DISMISSED':
			case 'CLOSED':
			case 'NO_ACTION':
				return 'destructive'
			default:
				return 'outline'
		}
	}

	const formatStatus = (status: string) => {
		return status.replace(/_/g, ' ').toLowerCase().replace(/\b\w/g, l => l.toUpperCase())
	}

	// Loading skeleton
	if (reportsLoading || disputesLoading) {
		return (
			<div className='md:p-6 md:max-w-7xl md:mx-auto space-y-8'>
				<div>
					<Skeleton className='h-9 w-48 mb-2' />
					<Skeleton className='h-5 w-96' />
				</div>
				<div className='space-y-4'>
					{[...Array(3)].map((_, i) => (
						<Skeleton key={i} className='h-24 w-full' />
					))}
				</div>
			</div>
		)
	}

	const reports = reportsData?.result?.data || []
	const reportsMeta = reportsData?.result?.meta
	const disputes = disputesData?.result?.data || []
	const disputesMeta = disputesData?.result?.meta

	const hasNoData = reports.length === 0 && disputes.length === 0

	return (
		<div className='md:p-6 md:max-w-7xl md:mx-auto space-y-8'>
			{/* Header */}
			<div>
				<h2 className='text-2xl font-semibold text-gray-800'>My Reports & Disputes</h2>
				<p className='text-sm text-gray-500 mt-1'>
					Track the status of reports you&apos;ve submitted and disputes you&apos;ve filed.
				</p>
			</div>

			{hasNoData ? (
				<Card>
					<CardContent className='py-12 text-center'>
						<FileWarning className='w-12 h-12 text-slate-400 mx-auto mb-4' />
						<h3 className='text-lg font-medium text-slate-700'>No Reports or Disputes</h3>
						<p className='text-sm text-slate-500 mt-1'>
							You haven&apos;t submitted any reports or filed any disputes yet.
						</p>
					</CardContent>
				</Card>
			) : (
				<>
					{/* Disputes Section */}
					{disputes.length > 0 && (
						<section>
							<h3 className='text-lg font-medium text-slate-800 mb-4'>Order Disputes</h3>
							<div className='space-y-3'>
								{disputes.map((dispute) => (
									<Card key={dispute.id} className='hover:shadow-sm transition-shadow'>
										<CardContent className='p-4'>
											<div className='flex flex-col md:flex-row md:items-center justify-between gap-3'>
												<div className='flex-1'>
													<div className='flex items-center gap-2 mb-1'>
														{statusIcon(dispute.status)}
														<span className='font-medium'>
															Order #{dispute.order.orderNumber}
														</span>
														<Badge variant={statusBadgeVariant(dispute.status)}>
															{formatStatus(dispute.status)}
														</Badge>
													</div>
													<p className='text-sm text-slate-600 line-clamp-2'>
														{dispute.description}
													</p>
													<p className='text-xs text-slate-400 mt-1'>
														Filed on {format(new Date(dispute.createdAt), 'MMM d, yyyy')}
														{dispute.disputedAmount && (
															<> • Amount: ${dispute.disputedAmount.toFixed(2)}</>
														)}
													</p>
												</div>
												{dispute.resolution && (
													<div className='text-sm text-slate-600 bg-slate-50 rounded-md p-2 max-w-xs'>
														<span className='font-medium'>Resolution: </span>
														{dispute.resolution}
													</div>
												)}
											</div>
										</CardContent>
									</Card>
								))}
							</div>

							{/* Disputes Pagination */}
							{disputesMeta && disputesMeta.totalPages > 1 && (
								<div className='flex justify-center items-center gap-2 mt-4'>
									<Button
										variant='outline'
										size='sm'
										onClick={() => setDisputesPage((p) => Math.max(1, p - 1))}
										disabled={!disputesMeta.hasPrev}
									>
										<ChevronLeft className='w-4 h-4' />
									</Button>
									<span className='text-sm text-slate-600'>
										Page {disputesMeta.page} of {disputesMeta.totalPages}
									</span>
									<Button
										variant='outline'
										size='sm'
										onClick={() => setDisputesPage((p) => p + 1)}
										disabled={!disputesMeta.hasNext}
									>
										<ChevronRight className='w-4 h-4' />
									</Button>
								</div>
							)}
						</section>
					)}

					{/* Reports Section */}
					{reports.length > 0 && (
						<section>
							<h3 className='text-lg font-medium text-slate-800 mb-4'>Submitted Reports</h3>
							<div className='space-y-3'>
								{reports.map((report) => (
									<Card key={report.id} className='hover:shadow-sm transition-shadow'>
										<CardContent className='p-4'>
											<div className='flex flex-col md:flex-row md:items-center justify-between gap-3'>
												<div className='flex-1'>
													<div className='flex items-center gap-2 mb-1'>
														{statusIcon(report.status)}
														<span className='font-medium capitalize'>
															{report.reportedEntity?.type} Report
														</span>
														<Badge variant={statusBadgeVariant(report.status)}>
															{formatStatus(report.status)}
														</Badge>
														<Badge variant='outline' className='text-xs'>
															{report.reportType?.replace(/_/g, ' ')}
														</Badge>
													</div>
													<p className='text-sm text-slate-600 line-clamp-2'>
														{report.description}
													</p>
													<p className='text-xs text-slate-400 mt-1'>
														Submitted on {format(new Date(report.createdAt), 'MMM d, yyyy')}
														{report.relatedOrder && (
															<> • Order #{report.relatedOrder.orderNumber}</>
														)}
													</p>
												</div>
												{report.resolutionNote && (
													<div className='text-sm text-slate-600 bg-slate-50 rounded-md p-2 max-w-xs'>
														<span className='font-medium'>Resolution: </span>
														{report.resolutionNote}
													</div>
												)}
											</div>
										</CardContent>
									</Card>
								))}
							</div>

							{/* Reports Pagination */}
							{reportsMeta && reportsMeta.totalPages > 1 && (
								<div className='flex justify-center items-center gap-2 mt-4'>
									<Button
										variant='outline'
										size='sm'
										onClick={() => setReportsPage((p) => Math.max(1, p - 1))}
										disabled={!reportsMeta.hasPrev}
									>
										<ChevronLeft className='w-4 h-4' />
									</Button>
									<span className='text-sm text-slate-600'>
										Page {reportsMeta.page} of {reportsMeta.totalPages}
									</span>
									<Button
										variant='outline'
										size='sm'
										onClick={() => setReportsPage((p) => p + 1)}
										disabled={!reportsMeta.hasNext}
									>
										<ChevronRight className='w-4 h-4' />
									</Button>
								</div>
							)}
						</section>
					)}
				</>
			)}
		</div>
	)
}
