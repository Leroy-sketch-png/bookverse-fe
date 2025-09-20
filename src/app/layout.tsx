import AppProviders from '@/components/providers/AppProviders'
import fonts from '@/configs/fonts'
import { cn } from '@/lib/utils'
import type { Metadata } from 'next'
import './globals.css'
import NextTopLoader from 'nextjs-toploader'

export const metadata: Metadata = {
	title: 'Bookverse Project',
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
				<AppProviders>{children}</AppProviders>
			</body>
		</html>
	)
}
