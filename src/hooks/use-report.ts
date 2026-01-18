import { useMutation } from '@tanstack/react-query'
import { submitReport } from '@/services/report'
import type { CreateReportRequest } from '@/lib/@types/report.type'
import { handleAxiosError } from '@/lib/utils'
import { toast } from 'react-toastify'

/**
 * Hook for submitting reports.
 */
export function useSubmitReport() {
	return useMutation({
		mutationFn: (request: CreateReportRequest) => submitReport(request),
		onSuccess: (data) => {
			toast.success(data.message || 'Report submitted successfully')
		},
		onError: (error: unknown) => {
			handleAxiosError(error)
		},
	})
}
