'use client'
import app from '@/configs/app'
import { useEffect, useState } from 'react'

const ResendOtpButton = ({ onResend }: { onResend: () => void }) => {
	const [cooldown, setCooldown] = useState(0)

	const handleClick = () => {
		if (cooldown > 0) return
		onResend()

		const endTime = Date.now() + app.COOLDOWN_SECONDS * 1000
		localStorage.setItem(app.STORAGE_KEY, endTime.toString())
		setCooldown(app.COOLDOWN_SECONDS)
	}

	useEffect(() => {
		const savedTime = localStorage.getItem(app.STORAGE_KEY)
		if (savedTime) {
			const remaining = Math.floor((parseInt(savedTime) - Date.now()) / 1000)
			if (remaining > 0) setCooldown(remaining)
			else localStorage.removeItem(app.STORAGE_KEY)
		}

		if (cooldown === 0) return

		const interval = setInterval(() => {
			setCooldown(prev => {
				if (prev <= 1) {
					localStorage.removeItem(app.STORAGE_KEY)
					clearInterval(interval)
					return 0
				}
				return prev - 1
			})
		}, 1000)

		return () => clearInterval(interval)
	}, [cooldown])

	return (
		<p
			onClick={() => {
				if (cooldown > 0) return
				handleClick()
			}}
			className={`font-medium hover:underline text-xs cursor-pointer ${
				cooldown > 0
					? 'text-[#0eb9c2] opacity-50 pointer-events-none'
					: 'text-[#11DCE8]'
			}`}
		>
			{cooldown > 0 ? `Resend OTP in ${cooldown}s` : 'Resend OTP?'}
		</p>
	)
}

export default ResendOtpButton
