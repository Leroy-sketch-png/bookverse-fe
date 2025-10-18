import { Suspense } from 'react'
import SellerAnalyticsClient from './components/SellerAnalyticsClient'
import Loading from '@/components/ui/loading'

export default function SellerAnalyticsPage() {
	return (
		<Suspense fallback={<Loading />}>
			<SellerAnalyticsClient />
		</Suspense>
	)
}
