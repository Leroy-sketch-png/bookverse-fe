'use client'

import { useState, useEffect } from 'react'
import { Bell, Eye, Mail, MessageSquare, ShoppingCart, Save, Check, Loader2, BookOpen, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { toast } from 'react-toastify'
import { updateProfile, getMe } from '@/services/users'
import { handleAxiosError } from '@/lib/utils'
import { 
	parsePreferences, 
	stringifyPreferences, 
	DEFAULT_NOTIFICATIONS, 
	DEFAULT_PRIVACY,
	type NotificationSettings,
	type PrivacySettings,
	type UserPreferences
} from '@/lib/@types/preferences.type'
import Link from 'next/link'

/**
 * P5 #172: Settings tab for buyers.
 * Now unified with reading preferences from onboarding.
 * All preferences stored in single JSON field.
 */

export default function SettingsTab() {
	const [fullPreferences, setFullPreferences] = useState<UserPreferences | null>(null)
	const [notifications, setNotifications] = useState<NotificationSettings>(DEFAULT_NOTIFICATIONS)
	const [privacy, setPrivacy] = useState<PrivacySettings>(DEFAULT_PRIVACY)
	const [isSaving, setIsSaving] = useState(false)
	const [isLoading, setIsLoading] = useState(true)
	const [hasChanges, setHasChanges] = useState(false)

	// Load existing preferences on mount
	useEffect(() => {
		async function loadPreferences() {
			try {
				const { result } = await getMe()
				const prefs = parsePreferences(result?.profile?.preferences)
				setFullPreferences(prefs)
				setNotifications(prefs.notifications ?? DEFAULT_NOTIFICATIONS)
				setPrivacy(prefs.privacy ?? DEFAULT_PRIVACY)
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
			// Merge with existing preferences (preserve reading prefs from onboarding)
			const updatedPrefs: UserPreferences = {
				...(fullPreferences ?? parsePreferences(null)),
				notifications,
				privacy,
				lastUpdated: new Date().toISOString(),
			}
			await updateProfile({ preferences: stringifyPreferences(updatedPrefs) })
			setFullPreferences(updatedPrefs)
			toast.success('Settings saved successfully')
			setHasChanges(false)
		} catch (error) {
			handleAxiosError(error)
		} finally {
			setIsSaving(false)
		}
	}

	// Check if user has completed reading onboarding
	const hasReadingPreferences = fullPreferences?.onboardingCompleted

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

			{/* Reading Preferences Section */}
			<div className='bg-white rounded-lg border border-linen overflow-hidden'>
				<div className='flex items-center gap-3 p-4 border-b border-linen bg-cream/50'>
					<BookOpen className='w-5 h-5 text-burgundy' />
					<div className='flex-1'>
						<h3 className='font-semibold text-charcoal'>Reading Preferences</h3>
						<p className='text-sm text-walnut'>Your personalized book recommendations</p>
					</div>
					{hasReadingPreferences && (
						<Link 
							href='/onboarding/reading' 
							className='text-sm text-burgundy hover:underline flex items-center gap-1'
						>
							<Sparkles className='w-3 h-3' />
							Retake Quiz
						</Link>
					)}
				</div>

				<div className='p-4'>
					{hasReadingPreferences ? (
						<div className='space-y-4'>
							{/* Show Reading Habits */}
							<div className='grid grid-cols-2 gap-4'>
								<div className='bg-cream/30 rounded-lg p-3'>
									<p className='text-xs text-walnut mb-1'>Reading Pace</p>
									<p className='text-sm font-medium text-charcoal capitalize'>
										{fullPreferences?.readingHabits?.pacePreference?.replace(/-/g, ' ') || 'Any'}
									</p>
								</div>
								<div className='bg-cream/30 rounded-lg p-3'>
									<p className='text-xs text-walnut mb-1'>Budget</p>
									<p className='text-sm font-medium text-charcoal capitalize'>
										{fullPreferences?.readingHabits?.budgetRange?.replace(/-/g, ' ') || 'Any'}
									</p>
								</div>
								<div className='bg-cream/30 rounded-lg p-3'>
									<p className='text-xs text-walnut mb-1'>Book Condition</p>
									<p className='text-sm font-medium text-charcoal capitalize'>
										{fullPreferences?.readingHabits?.conditionPreference?.replace(/-/g, ' ') || 'Any'}
									</p>
								</div>
								<div className='bg-cream/30 rounded-lg p-3'>
									<p className='text-xs text-walnut mb-1'>Format</p>
									<p className='text-sm font-medium text-charcoal capitalize'>
										{fullPreferences?.readingHabits?.formatPreference?.replace(/-/g, ' ') || 'Any'}
									</p>
								</div>
							</div>

							{/* Show Favorite Categories */}
							{fullPreferences?.categories && fullPreferences.categories.length > 0 && (
								<div>
									<p className='text-xs text-walnut mb-2'>Favorite Genres</p>
									<div className='flex flex-wrap gap-2'>
										{fullPreferences.categories.map((cat) => (
											<span 
												key={cat.slug}
												className='px-3 py-1 bg-burgundy/10 text-burgundy text-sm rounded-full'
											>
												{cat.name}
											</span>
										))}
									</div>
								</div>
							)}
						</div>
					) : (
						<div className='text-center py-6'>
							<Sparkles className='w-8 h-8 text-burgundy/50 mx-auto mb-3' />
							<p className='text-sm text-walnut mb-3'>
								Take our quick reading quiz to get personalized book recommendations
							</p>
							<Link href='/onboarding/reading'>
								<Button variant='outline' size='sm' className='gap-2'>
									<BookOpen className='w-4 h-4' />
									Take Reading Quiz
								</Button>
							</Link>
						</div>
					)}
				</div>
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
