'use client'

import { useState, useEffect } from 'react'
import { Bell, Eye, Mail, MessageSquare, ShoppingCart, Save, Check, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { toast } from 'react-toastify'
import { updateProfile, getMe } from '@/services/users'
import { handleAxiosError } from '@/lib/utils'

/**
 * P5 #172: Settings tab for buyers.
 * Previously only sellers had notification/privacy settings.
 * This gives all users control over their preferences.
 */

interface NotificationSettings {
	emailOrderUpdates: boolean
	emailOrderShipped: boolean
	emailOrderDelivered: boolean
	emailPromos: boolean
	emailNewsletter: boolean
	pushMessages: boolean
	pushPriceDrops: boolean
}

interface PrivacySettings {
	showWishlistPublic: boolean
	showOrderHistory: boolean
	allowSellerMessages: boolean
}

const defaultNotifications: NotificationSettings = {
	emailOrderUpdates: true,
	emailOrderShipped: true,
	emailOrderDelivered: true,
	emailPromos: false,
	emailNewsletter: false,
	pushMessages: true,
	pushPriceDrops: true,
}

const defaultPrivacy: PrivacySettings = {
	showWishlistPublic: false,
	showOrderHistory: false,
	allowSellerMessages: true,
}

export default function SettingsTab() {
	const [notifications, setNotifications] = useState<NotificationSettings>(defaultNotifications)
	const [privacy, setPrivacy] = useState<PrivacySettings>(defaultPrivacy)
	const [isSaving, setIsSaving] = useState(false)
	const [isLoading, setIsLoading] = useState(true)
	const [hasChanges, setHasChanges] = useState(false)

	// Load existing preferences on mount
	useEffect(() => {
		async function loadPreferences() {
			try {
				const { result } = await getMe()
				if (result?.profile?.preferences) {
					const saved = JSON.parse(result.profile.preferences)
					if (saved.notifications) setNotifications(prev => ({ ...prev, ...saved.notifications }))
					if (saved.privacy) setPrivacy(prev => ({ ...prev, ...saved.privacy }))
				}
			} catch {
				// If preferences don't exist yet, use defaults
			} finally {
				setIsLoading(false)
			}
		}
		loadPreferences()
	}, [])

	const handleNotificationChange = (key: keyof NotificationSettings, value: boolean) => {
		setNotifications(prev => ({ ...prev, [key]: value }))
		setHasChanges(true)
	}

	const handlePrivacyChange = (key: keyof PrivacySettings, value: boolean) => {
		setPrivacy(prev => ({ ...prev, [key]: value }))
		setHasChanges(true)
	}

	const handleSave = async () => {
		setIsSaving(true)
		try {
			// Save preferences as JSON string in user profile
			const preferencesJson = JSON.stringify({ notifications, privacy })
			await updateProfile({ preferences: preferencesJson })
			toast.success('Settings saved successfully')
			setHasChanges(false)
		} catch (error) {
			handleAxiosError(error)
		} finally {
			setIsSaving(false)
		}
	}

	if (isLoading) {
		return (
			<div className='flex items-center justify-center py-12'>
				<Loader2 className='w-6 h-6 animate-spin text-burgundy' />
			</div>
		)
	}

	return (
		<div className='space-y-6'>
			{/* Header */}
			<div className='flex items-center justify-between'>
				<div>
					<h2 className='text-2xl font-bold text-charcoal'>Settings</h2>
					<p className='text-sm text-walnut'>
						Manage your notification preferences and privacy settings
					</p>
				</div>
				<Button
					onClick={handleSave}
					disabled={!hasChanges || isSaving}
					className='gap-2'
				>
					{isSaving ? (
						<>Saving...</>
					) : hasChanges ? (
						<>
							<Save className='w-4 h-4' />
							Save Changes
						</>
					) : (
						<>
							<Check className='w-4 h-4' />
							Saved
						</>
					)}
				</Button>
			</div>

			{/* Notification Settings */}
			<div className='bg-white rounded-lg border border-linen overflow-hidden'>
				<div className='flex items-center gap-3 p-4 border-b border-linen bg-cream/50'>
					<Bell className='w-5 h-5 text-burgundy' />
					<div>
						<h3 className='font-semibold text-charcoal'>Notifications</h3>
						<p className='text-sm text-walnut'>Choose what updates you receive</p>
					</div>
				</div>

				<div className='p-4 space-y-4'>
					{/* Email Notifications */}
					<div className='space-y-3'>
						<h4 className='text-sm font-medium text-charcoal flex items-center gap-2'>
							<Mail className='w-4 h-4 text-stone' />
							Email Notifications
						</h4>
						
						<div className='ml-6 space-y-3'>
							<SettingRow
								label='Order updates'
								description='Get notified when your order status changes'
								checked={notifications.emailOrderUpdates}
								onChange={(checked) => handleNotificationChange('emailOrderUpdates', checked)}
							/>
							<SettingRow
								label='Shipping notifications'
								description='Know when your order ships'
								checked={notifications.emailOrderShipped}
								onChange={(checked) => handleNotificationChange('emailOrderShipped', checked)}
							/>
							<SettingRow
								label='Delivery confirmation'
								description='Get notified when your order is delivered'
								checked={notifications.emailOrderDelivered}
								onChange={(checked) => handleNotificationChange('emailOrderDelivered', checked)}
							/>
							<SettingRow
								label='Promotional emails'
								description='Sales, special offers, and discounts'
								checked={notifications.emailPromos}
								onChange={(checked) => handleNotificationChange('emailPromos', checked)}
							/>
						</div>
					</div>

					{/* Push/In-App Notifications */}
					<div className='space-y-3 pt-3 border-t border-linen'>
						<h4 className='text-sm font-medium text-charcoal flex items-center gap-2'>
							<ShoppingCart className='w-4 h-4 text-stone' />
							In-App Notifications
						</h4>
						
						<div className='ml-6 space-y-3'>
							<SettingRow
								label='New messages'
								description='Get notified when sellers message you'
								checked={notifications.pushMessages}
								onChange={(checked) => handleNotificationChange('pushMessages', checked)}
							/>
							<SettingRow
								label='Price drops'
								description='Know when items in your wishlist go on sale'
								checked={notifications.pushPriceDrops}
								onChange={(checked) => handleNotificationChange('pushPriceDrops', checked)}
							/>
						</div>
					</div>
				</div>
			</div>

			{/* Privacy Settings */}
			<div className='bg-white rounded-lg border border-linen overflow-hidden'>
				<div className='flex items-center gap-3 p-4 border-b border-linen bg-cream/50'>
					<Eye className='w-5 h-5 text-burgundy' />
					<div>
						<h3 className='font-semibold text-charcoal'>Privacy</h3>
						<p className='text-sm text-walnut'>Control your profile visibility</p>
					</div>
				</div>

				<div className='p-4 space-y-3'>
					<SettingRow
						label='Public wishlist'
						description='Allow others to see your wishlist'
						checked={privacy.showWishlistPublic}
						onChange={(checked) => handlePrivacyChange('showWishlistPublic', checked)}
					/>
					<SettingRow
						label='Allow seller messages'
						description='Let sellers contact you about your orders'
						checked={privacy.allowSellerMessages}
						onChange={(checked) => handlePrivacyChange('allowSellerMessages', checked)}
					/>
				</div>
			</div>

			{/* Info Note */}
			<div className='bg-cream/50 rounded-lg p-4 border border-linen'>
				<div className='flex items-start gap-3'>
					<MessageSquare className='w-5 h-5 text-walnut mt-0.5' />
					<div className='text-sm text-walnut'>
						<p className='font-medium text-charcoal mb-1'>Need to update your password?</p>
						<p>
							Password and two-factor authentication settings are in the{' '}
							<a href='/home/my-account?tab=security' className='text-burgundy hover:underline'>
								Security tab
							</a>
							.
						</p>
					</div>
				</div>
			</div>
		</div>
	)
}

interface SettingRowProps {
	label: string
	description: string
	checked: boolean
	onChange: (checked: boolean) => void
}

function SettingRow({ label, description, checked, onChange }: SettingRowProps) {
	return (
		<div className='flex items-center justify-between'>
			<div>
				<p className='text-sm font-medium text-charcoal'>{label}</p>
				<p className='text-xs text-walnut'>{description}</p>
			</div>
			<Switch
				checked={checked}
				onCheckedChange={onChange}
			/>
		</div>
	)
}
