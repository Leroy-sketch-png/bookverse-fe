import { DashboardSkeleton } from '@/components/PageLoading'

export default function Loading() {
	return (
		<div className='px-4 md:px-6 py-6'>
			<DashboardSkeleton />
		</div>
	)
}
