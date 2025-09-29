import AppProviders from '@/components/providers/AppProviders'
import fonts from '@/configs/fonts'
import { cn } from '@/lib/utils'
import type { Metadata } from 'next'
import NextTopLoader from 'nextjs-toploader'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import './globals.css'
// import PollingClient from '@/components/PollingClient'

export const metadata: Metadata = {
	title: 'Bookverse',
	icons: {
		icon: '/images/logo.png',
	},
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang='en'>
			<body className={cn(fonts.sans.className, 'text-[0.9375rem]')}>
				<NextTopLoader
					color='#11DCE8'
					crawlSpeed={200}
					height={3}
					showSpinner={false}
					shadow={false}
				/>
				<AppProviders>
					{/* <PollingClient /> */}
					{children}
				</AppProviders>
				<ToastContainer
					position='bottom-right'
					autoClose={4000}
					hideProgressBar={false}
					newestOnTop={false}
					closeOnClick
					pauseOnHover
					draggable
					theme='colored'
				/>
			</body>
		</html>
	)
}
