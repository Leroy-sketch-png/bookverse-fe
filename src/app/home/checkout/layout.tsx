export default function CheckoutLayout({
	children,
}: {
	children: React.ReactNode
}) {
	return (
		<div className='min-h-screen bg-parchment py-4 md:py-8'>
			<div className='container mx-auto px-3 sm:px-4 max-w-6xl'>{children}</div>
		</div>
	)
}
