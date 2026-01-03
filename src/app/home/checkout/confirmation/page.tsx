export const dynamic = 'force-dynamic';
export const revalidate = 0;

import { Suspense } from 'react';
import OrderConfirmationPage from './OrderConfirmationPage';

export default function Page() {
	return (
		<Suspense
			fallback={
				<div className='min-h-screen flex items-center justify-center'>
					<div className='animate-spin h-10 w-10 rounded-full border-b-2 border-indigo-600' />
				</div>
			}
		>
			<OrderConfirmationPage />
		</Suspense>
	);
}