import AppProviders from '@/components/providers/AppProviders'
import fonts from '@/configs/fonts'
import { cn } from '@/lib/utils'
import type { Metadata } from 'next'
import './globals.css'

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
				<AppProviders>{children}</AppProviders>
			</body>
		</html>
	)
}
