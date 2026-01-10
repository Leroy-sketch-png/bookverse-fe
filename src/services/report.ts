import { apiEndpoints } from '@/configs/apis'
import { api } from '@/lib/axios'
import type { CreateReportRequest, ReportSubmittedResponse } from '@/lib/@types/report.type'

/**
 * Submit a report for a listing, seller, or review.
 */
export const submitReport = async (request: CreateReportRequest): Promise<ReportSubmittedResponse> => {
	const { data } = await api.post<{ result: ReportSubmittedResponse }>(
		apiEndpoints.moderation.reports.create,
		request
	)
	return data.result
}
