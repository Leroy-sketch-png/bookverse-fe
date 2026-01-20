'use client'

import { useState } from 'react'
import { useReports, useTakeActionOnReport } from '@/hooks/use-moderation'
import type {
    UserReport,
    ReportStatus,
    ReportType,
    ReportPriority,
    ModerationActionRequest,
} from '@/lib/@types/moderation.type'
import {
    AlertTriangle,
    AlertCircle,
    CheckCircle,
    XCircle,
    Eye,
    User,
    ShoppingBag,
    Filter,
} from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { EvidenceGrid } from './EvidenceItem'
import { QueueSkeleton } from './QueueSkeleton'

const priorityColors: Record<ReportPriority, string> = {
    LOW: 'bg-slate-500',
    MEDIUM: 'bg-amber-500',
    HIGH: 'bg-orange-500',
    CRITICAL: 'bg-red-500',
}

const statusColors: Record<ReportStatus, string> = {
    OPEN: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    INVESTIGATING: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    RESOLVED: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    CLOSED: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
}

const reportTypeLabels: Record<ReportType, string> = {
    COUNTERFEIT: 'Counterfeit',
    FRAUD: 'Fraud',
    HARASSMENT: 'Harassment',
    SPAM: 'Spam',
    OTHER: 'Other',
}

export default function ReportsQueue() {
    const [statusFilter, setStatusFilter] = useState<ReportStatus | undefined>(
        'OPEN'
    )
    const [typeFilter, setTypeFilter] = useState<ReportType | undefined>()
    const [priorityFilter, setPriorityFilter] = useState<
        ReportPriority | undefined
    >()
    const [page, setPage] = useState(1)
    const [selectedReport, setSelectedReport] = useState<UserReport | null>(null)
    const [confirmAction, setConfirmAction] = useState<{
        reportId: number
        action: ModerationActionRequest['action']
        note: string
    } | null>(null)

    const { data, isLoading, error } = useReports({
        status: statusFilter,
        type: typeFilter,
        priority: priorityFilter,
        page,
        limit: 20,
    })

    const actionMutation = useTakeActionOnReport()

    const handleAction = async (
        reportId: number,
        action: ModerationActionRequest['action'],
        note?: string
    ) => {
        await actionMutation.mutateAsync({
            reportId,
            request: { action, note },
        })
        setSelectedReport(null)
    }

    if (isLoading) return <QueueSkeleton count={5} />

    if (error) {
        return (
            <div className='flex flex-col items-center justify-center py-16 text-center'>
                <AlertCircle className='w-12 h-12 text-red-400 mb-4' />
                <h3 className='text-lg font-semibold text-white mb-2'>
                    Failed to load reports
                </h3>
                <p className='text-slate-400'>Please try again later.</p>
            </div>
        )
    }

    const reports = data?.result?.data ?? []
    const meta = data?.result?.meta

    return (
        <div className='space-y-6'>
            {/* Filters */}
            <div className='flex flex-wrap gap-4 items-center'>
                <div className='flex items-center gap-2'>
                    <Filter className='w-4 h-4 text-slate-400' />
                    <span className='text-sm text-slate-400'>Filters:</span>
                </div>

                <select
                    value={statusFilter ?? ''}
                    onChange={(e) =>
                        setStatusFilter(
                            (e.target.value as ReportStatus) || undefined
                        )
                    }
                    className='bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500'
                >
                    <option value=''>All Statuses</option>
                    <option value='OPEN'>Open</option>
                    <option value='INVESTIGATING'>Investigating</option>
                    <option value='RESOLVED'>Resolved</option>
                    <option value='CLOSED'>Closed</option>
                </select>

                <select
                    value={typeFilter ?? ''}
                    onChange={(e) =>
                        setTypeFilter((e.target.value as ReportType) || undefined)
                    }
                    className='bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500'
                >
                    <option value=''>All Types</option>
                    <option value='COUNTERFEIT'>Counterfeit</option>
                    <option value='FRAUD'>Fraud</option>
                    <option value='HARASSMENT'>Harassment</option>
                    <option value='SPAM'>Spam</option>
                    <option value='OTHER'>Other</option>
                </select>

                <select
                    value={priorityFilter ?? ''}
                    onChange={(e) =>
                        setPriorityFilter(
                            (e.target.value as ReportPriority) || undefined
                        )
                    }
                    className='bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500'
                >
                    <option value=''>All Priorities</option>
                    <option value='CRITICAL'>Critical</option>
                    <option value='HIGH'>High</option>
                    <option value='MEDIUM'>Medium</option>
                    <option value='LOW'>Low</option>
                </select>
            </div>

            {/* Reports List */}
            {reports.length === 0 ? (
                <div className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-12 text-center'>
                    <CheckCircle className='w-12 h-12 text-emerald-400 mx-auto mb-4' />
                    <h3 className='text-lg font-semibold text-white mb-2'>
                        No reports found
                    </h3>
                    <p className='text-slate-400'>
                        No reports match your filters.
                    </p>
                </div>
            ) : (
                <div className='space-y-4'>
                    {reports.map((report) => (
                        <div
                            key={report.id}
                            className='bg-slate-800/50 border border-slate-700/50 rounded-xl p-4 hover:bg-slate-800/70 transition-colors'
                        >
                            <div className='flex items-start justify-between gap-4'>
                                <div className='flex-1'>
                                    {/* Header */}
                                    <div className='flex items-center gap-3 mb-2'>
                                        <span
                                            className={`px-2 py-0.5 rounded text-xs font-medium text-white ${
                                                priorityColors[report.priority]
                                            }`}
                                        >
                                            {report.priority}
                                        </span>
                                        <span
                                            className={`px-2 py-0.5 rounded border text-xs font-medium ${
                                                statusColors[report.status]
                                            }`}
                                        >
                                            {report.status}
                                        </span>
                                        <span className='text-sm text-white font-medium'>
                                            {reportTypeLabels[report.reportType]}
                                        </span>
                                    </div>

                                    {/* Description */}
                                    <p className='text-sm text-slate-300 mb-3 line-clamp-2'>
                                        {report.description}
                                    </p>

                                    {/* Meta */}
                                    <div className='flex items-center gap-4 text-xs text-slate-400'>
                                        <div className='flex items-center gap-1'>
                                            <User className='w-3 h-3' />
                                            <span>
                                                Reported by:{' '}
                                                {report.reporter.name}
                                            </span>
                                        </div>
                                        <div className='flex items-center gap-1'>
                                            <AlertTriangle className='w-3 h-3' />
                                            <span>
                                                Against:{' '}
                                                {report.reportedEntity.name} (
                                                {report.reportedEntity.type})
                                            </span>
                                        </div>
                                        {report.relatedOrder && (
                                            <div className='flex items-center gap-1'>
                                                <ShoppingBag className='w-3 h-3' />
                                                <span>
                                                    Order #
                                                    {
                                                        report.relatedOrder
                                                            .orderNumber
                                                    }
                                                </span>
                                            </div>
                                        )}
                                        <span>
                                            {formatDistanceToNow(
                                                new Date(report.createdAt),
                                                { addSuffix: true }
                                            )}
                                        </span>
                                    </div>
                                </div>

                                {/* Actions */}
                                <div className='flex items-center gap-2'>
                                    <button
                                        type='button'
                                        onClick={() => setSelectedReport(report)}
                                        className='p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors'
                                        title='View Details'
                                        aria-label='View report details'
                                    >
                                        <Eye className='w-4 h-4' />
                                    </button>
                                    {report.status === 'OPEN' && (
                                        <>
                                            <button
                                                type='button'
                                                onClick={() =>
                                                    handleAction(
                                                        report.id,
                                                        'DISMISS',
                                                        'Report dismissed'
                                                    )
                                                }
                                                disabled={actionMutation.isPending}
                                                className='p-2 text-slate-400 hover:text-white hover:bg-slate-700 rounded-lg transition-colors'
                                                title='Dismiss'
                                                aria-label='Dismiss report'
                                            >
                                                <XCircle className='w-4 h-4' />
                                            </button>
                                        </>
                                    )}
                                </div>
                            </div>

                            {/* Evidence */}
                            {report.evidenceUrls.length > 0 && (
                                <div className='mt-3 pt-3 border-t border-slate-700/50'>
                                    <p className='text-xs text-slate-400 mb-2'>
                                        Evidence ({report.evidenceUrls.length}{' '}
                                        files)
                                    </p>
                                    <EvidenceGrid urls={report.evidenceUrls} maxVisible={4} size='sm' />
                                </div>
                            )}
                        </div>
                    ))}

                    {/* Pagination */}
                    {meta && meta.totalPages > 1 && (
                        <div className='flex items-center justify-between pt-4'>
                            <p className='text-sm text-slate-400'>
                                Page {meta.page} of {meta.totalPages} (
                                {meta.totalItems} reports)
                            </p>
                            <div className='flex gap-2'>
                                <button
                                    type='button'
                                    onClick={() => setPage((p) => p - 1)}
                                    disabled={!meta.hasPrev}
                                    className='px-3 py-1 bg-slate-700 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed'
                                    aria-label='Previous page'
                                >
                                    Previous
                                </button>
                                <button
                                    type='button'
                                    onClick={() => setPage((p) => p + 1)}
                                    disabled={!meta.hasNext}
                                    className='px-3 py-1 bg-slate-700 text-white rounded disabled:opacity-50 disabled:cursor-not-allowed'
                                    aria-label='Next page'
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Report Detail Modal */}
            {selectedReport && (
                <div className='fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4'>
                    <div className='bg-slate-800 border border-slate-700 rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto'>
                        <div className='p-6 border-b border-slate-700'>
                            <div className='flex items-center justify-between'>
                                <h2 className='text-lg font-semibold text-white'>
                                    Report Details
                                </h2>
                                <button
                                    type='button'
                                    onClick={() => setSelectedReport(null)}
                                    className='text-slate-400 hover:text-white'
                                    aria-label='Close report details'
                                >
                                    <XCircle className='w-5 h-5' />
                                </button>
                            </div>
                        </div>

                        <div className='p-6 space-y-6'>
                            {/* Report Info */}
                            <div className='space-y-4'>
                                <div className='flex items-center gap-3'>
                                    <span
                                        className={`px-2 py-0.5 rounded text-xs font-medium text-white ${
                                            priorityColors[
                                                selectedReport.priority
                                            ]
                                        }`}
                                    >
                                        {selectedReport.priority}
                                    </span>
                                    <span
                                        className={`px-2 py-0.5 rounded border text-xs font-medium ${
                                            statusColors[selectedReport.status]
                                        }`}
                                    >
                                        {selectedReport.status}
                                    </span>
                                    <span className='text-white font-medium'>
                                        {
                                            reportTypeLabels[
                                                selectedReport.reportType
                                            ]
                                        }
                                    </span>
                                </div>

                                <p className='text-slate-300'>
                                    {selectedReport.description}
                                </p>
                            </div>

                            {/* Reporter */}
                            <div className='bg-slate-900/50 rounded-lg p-4'>
                                <h4 className='text-sm font-medium text-white mb-2'>
                                    Reporter
                                </h4>
                                <p className='text-slate-300'>
                                    {selectedReport.reporter.name}
                                </p>
                                <p className='text-xs text-slate-400 mt-1'>
                                    Report history:{' '}
                                    {selectedReport.reporter.reportHistory.valid}/
                                    {
                                        selectedReport.reporter.reportHistory
                                            .submitted
                                    }{' '}
                                    valid reports
                                </p>
                            </div>

                            {/* Reported Entity */}
                            <div className='bg-slate-900/50 rounded-lg p-4'>
                                <h4 className='text-sm font-medium text-white mb-2'>
                                    Reported Entity
                                </h4>
                                <p className='text-slate-300'>
                                    {selectedReport.reportedEntity.name} (
                                    {selectedReport.reportedEntity.type})
                                </p>
                                {selectedReport.reportedEntity.profile && (
                                    <div className='text-xs text-slate-400 mt-1 space-y-1'>
                                        <p>
                                            Rating:{' '}
                                            {selectedReport.reportedEntity
                                                .profile.rating ?? 'N/A'}
                                        </p>
                                        <p>
                                            Total Sales:{' '}
                                            {
                                                selectedReport.reportedEntity
                                                    .profile.totalSales
                                            }
                                        </p>
                                        <p>
                                            Previous Reports:{' '}
                                            {
                                                selectedReport.reportedEntity
                                                    .profile.reportCount
                                            }
                                        </p>
                                    </div>
                                )}
                            </div>

                            {/* Evidence */}
                            {selectedReport.evidenceUrls.length > 0 && (
                                <div>
                                    <h4 className='text-sm font-medium text-white mb-2'>
                                        Evidence
                                    </h4>
                                    <EvidenceGrid urls={selectedReport.evidenceUrls} size='md' />
                                </div>
                            )}

                            {/* Actions */}
                            {selectedReport.status === 'OPEN' && (
                                <div className='flex gap-3'>
                                    <button
                                        type='button'
                                        onClick={() =>
                                            handleAction(
                                                selectedReport.id,
                                                'WARN_USER',
                                                'Warning issued'
                                            )
                                        }
                                        disabled={actionMutation.isPending}
                                        className='flex-1 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50'
                                    >
                                        Warn User
                                    </button>
                                    <button
                                        type='button'
                                        onClick={() =>
                                            setConfirmAction({
                                                reportId: selectedReport.id,
                                                action: 'SUSPEND_USER',
                                                note: 'Account suspended',
                                            })
                                        }
                                        disabled={actionMutation.isPending}
                                        className='flex-1 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50'
                                    >
                                        <AlertTriangle className='w-4 h-4 inline mr-1' />
                                        Suspend
                                    </button>
                                    <button
                                        type='button'
                                        onClick={() =>
                                            handleAction(
                                                selectedReport.id,
                                                'DISMISS',
                                                'Report dismissed - insufficient evidence'
                                            )
                                        }
                                        disabled={actionMutation.isPending}
                                        className='flex-1 py-2 bg-slate-600 hover:bg-slate-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50'
                                    >
                                        Dismiss
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Confirmation Dialog for Destructive Actions */}
            <AlertDialog open={!!confirmAction} onOpenChange={(open) => !open && setConfirmAction(null)}>
                <AlertDialogContent className='bg-slate-800 border-slate-700'>
                    <AlertDialogHeader>
                        <AlertDialogTitle className='text-white'>
                            Confirm Suspension
                        </AlertDialogTitle>
                        <AlertDialogDescription className='text-slate-400'>
                            Are you sure you want to suspend this user? This action will:
                            <ul className='list-disc list-inside mt-2 space-y-1'>
                                <li>Immediately suspend the user&apos;s account</li>
                                <li>Hide all their active listings</li>
                                <li>Notify the user via email</li>
                            </ul>
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className='bg-slate-700 text-white border-slate-600 hover:bg-slate-600'>
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => {
                                if (confirmAction) {
                                    handleAction(
                                        confirmAction.reportId,
                                        confirmAction.action,
                                        confirmAction.note
                                    )
                                    setConfirmAction(null)
                                }
                            }}
                            className='bg-red-600 hover:bg-red-700 text-white'
                        >
                            Yes, Suspend User
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    )
}
