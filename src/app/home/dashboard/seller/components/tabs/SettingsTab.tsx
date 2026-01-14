'use client'

import { useState, useEffect } from 'react'
import {
	Bell,
	ExternalLink,
	Lock,
	Store,
	Save,
	User,
	MapPin,
	Phone,
	Mail,
	Truck,
	Eye,
	MessageSquare,
	BarChart3,
	Check,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

// Feature flags
const MESSAGING_ENABLED = false // Messaging system not yet implemented (Post-MVP)
import { Input } from '@/components/ui/input'
import { Switch } from '@/components/ui/switch'
import { useUserStore } from '@/store'
import { useUpdateProfile } from '@/hooks/use-setup-profile'
import { useGetSellerSettings, useUpdateSellerSettings } from '@/hooks/use-seller'
import { toast } from 'react-toastify'
import routes from '@/configs/routes'
import Link from 'next/link'

// Types for settings
interface ShopSettings {
	shopName: string
	shopDescription: string
	location: string
	pickupAddress: string
	contactPhone: string
	contactEmail: string
}

interface ShippingSettings {
	standardShipping: boolean
	expressShipping: boolean
	localPickup: boolean
	freeShippingThreshold: number
	freeShippingEnabled: boolean
}

interface NotificationSettings {
	emailNewOrder: boolean
	emailOrderShipped: boolean
	emailLowStock: boolean
	emailWeeklyReport: boolean
	pushNewOrder: boolean
	pushMessages: boolean
}

interface PrivacySettings {
	showPhone: boolean
	allowMessages: boolean
	showStats: boolean
}

interface SellerSettings {
	shop: ShopSettings
	shipping: ShippingSettings
	notifications: NotificationSettings
	privacy: PrivacySettings
}

const defaultSettings: SellerSettings = {
	shop: {
		shopName: '',
		shopDescription: '',
		location: '',
		pickupAddress: '',
		contactPhone: '',
		contactEmail: '',
	},
	shipping: {
		standardShipping: true,
		expressShipping: false,
		localPickup: false,
		freeShippingThreshold: 200000,
		freeShippingEnabled: false,
	},
	notifications: {
		emailNewOrder: true,
		emailOrderShipped: true,
		emailLowStock: true,
		emailWeeklyReport: false,
		pushNewOrder: true,
		pushMessages: true,
	},
	privacy: {
		showPhone: true,
		allowMessages: true,
		showStats: true,
	},
}

const SettingsTab = () => {
	const { user } = useUserStore()
	const updateProfileMutation = useUpdateProfile()
	const updateSellerSettingsMutation = useUpdateSellerSettings()
	const { data: sellerSettingsData } = useGetSellerSettings()
	const [settings, setSettings] = useState<SellerSettings>(defaultSettings)
	const [isSaving, setIsSaving] = useState(false)
	const [hasChanges, setHasChanges] = useState(false)

	// Load settings from backend API on mount
	useEffect(() => {
		if (sellerSettingsData?.result) {
			const backendSettings = sellerSettingsData.result
			setSettings(prev => ({
				...prev,
				// Merge backend shipping settings with defaults
				shipping: {
					...prev.shipping,
					...(backendSettings.shipping as Partial<ShippingSettings> || {}),
				},
				// Merge backend notification settings with defaults
				notifications: {
					...prev.notifications,
					...(backendSettings.notifications as Partial<NotificationSettings> || {}),
				},
				// Merge backend privacy settings with defaults
				privacy: {
					...prev.privacy,
					...(backendSettings.privacy as Partial<PrivacySettings> || {}),
				},
			}))
		}
		// Initialize shop with user profile data
		if (user) {
			setSettings(prev => ({
				...prev,
				shop: {
					...prev.shop,
					shopName: user.profile?.displayName || '',
					location: user.profile?.location || '',
				},
			}))
		}
	}, [sellerSettingsData, user])

	// Track changes
	const updateSettings = <K extends keyof SellerSettings>(
		section: K,
		updates: Partial<SellerSettings[K]>,
	) => {
		setSettings(prev => ({
			...prev,
			[section]: { ...prev[section], ...updates },
		}))
		setHasChanges(true)
	}

	// Save settings
	const handleSave = async () => {
		setIsSaving(true)
		try {
			// Save profile fields to backend API
			await updateProfileMutation.mutateAsync({
				displayName: settings.shop.shopName || undefined,
				bio: settings.shop.shopDescription || undefined,
				location: settings.shop.location || undefined,
				phoneNumber: settings.shop.contactPhone || undefined,
			})
			
			// Save seller-specific settings to backend API
			await updateSellerSettingsMutation.mutateAsync({
				shipping: settings.shipping,
				notifications: settings.notifications,
				privacy: settings.privacy,
			})

			toast.success('Settings saved successfully!')
			setHasChanges(false)
		} catch {
			toast.error('Failed to save settings')
		} finally {
			setIsSaving(false)
		}
	}

	return (
		<div className='space-y-6'>
			{/* Header */}
			<div className='flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3'>
				<div>
					<h1 className='text-2xl font-semibold'>Settings</h1>
					<p className='text-sm text-muted-foreground mt-1'>
						Manage your seller account preferences
					</p>
				</div>
				<div className='flex gap-2'>
					{user && (
						<Link
							href={routes.seller.publicProfile(String(user.id))}
							target='_blank'
							rel='noopener noreferrer'
						>
							<Button variant='outline' className='gap-2'>
								<Eye className='h-4 w-4' />
								Preview Shop
								<ExternalLink className='h-3 w-3' />
							</Button>
						</Link>
					)}
					<Button
						onClick={handleSave}
						disabled={!hasChanges || isSaving}
						className='bg-orange-600 hover:bg-orange-700 text-white'
					>
						{isSaving ? (
							<>
								<span className='animate-spin mr-2'>⏳</span>
								Saving...
							</>
						) : (
							<>
								<Save className='h-4 w-4 mr-2' />
								Save Changes
							</>
						)}
					</Button>
				</div>
			</div>

			{/* Shop Profile Section */}
			<div className='bg-card border border-border rounded-lg p-6'>
				<div className='flex items-center gap-3 mb-6 pb-4 border-b border-border'>
					<div className='p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg'>
						<Store className='h-5 w-5 text-orange-600' />
					</div>
					<div>
						<h2 className='text-lg font-semibold'>Shop Profile</h2>
						<p className='text-sm text-muted-foreground'>
							Information displayed on your public seller page
						</p>
					</div>
				</div>

				<div className='grid gap-4'>
					<div className='grid sm:grid-cols-2 gap-4'>
						<div>
							<label className='block text-sm font-medium mb-2'>
								<User className='h-4 w-4 inline mr-1' />
								Shop Name <span className='text-red-500'>*</span>
							</label>
							<Input
								value={settings.shop.shopName}
								onChange={e =>
									updateSettings('shop', { shopName: e.target.value })
								}
								placeholder='Your shop name'
							/>
						</div>
						<div>
							<label className='block text-sm font-medium mb-2'>
								<MapPin className='h-4 w-4 inline mr-1' />
								Location
							</label>
							<Input
								value={settings.shop.location}
								onChange={e =>
									updateSettings('shop', { location: e.target.value })
								}
								placeholder='City, Country'
							/>
						</div>
					</div>

					<div>
						<label className='block text-sm font-medium mb-2'>
							Shop Description
						</label>
						<textarea
							value={settings.shop.shopDescription}
							onChange={e =>
								updateSettings('shop', { shopDescription: e.target.value })
							}
							placeholder='Tell customers about your shop and what makes it special...'
							rows={3}
							className='w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none'
						/>
						<p className='text-xs text-muted-foreground mt-1'>
							{settings.shop.shopDescription.length}/500 characters
						</p>
					</div>

					<div className='grid sm:grid-cols-2 gap-4'>
						<div>
							<label className='block text-sm font-medium mb-2'>
								<Phone className='h-4 w-4 inline mr-1' />
								Contact Phone
							</label>
							<Input
								value={settings.shop.contactPhone}
								onChange={e =>
									updateSettings('shop', { contactPhone: e.target.value })
								}
								placeholder='+84 xxx xxx xxx'
							/>
						</div>
						<div>
							<label className='block text-sm font-medium mb-2'>
								<Mail className='h-4 w-4 inline mr-1' />
								Contact Email
							</label>
							<Input
								value={settings.shop.contactEmail}
								onChange={e =>
									updateSettings('shop', { contactEmail: e.target.value })
								}
								placeholder='shop@example.com'
							/>
						</div>
					</div>

					<div>
						<label className='block text-sm font-medium mb-2'>
							<Truck className='h-4 w-4 inline mr-1' />
							Pickup Address
						</label>
						<Input
							value={settings.shop.pickupAddress}
							onChange={e =>
								updateSettings('shop', { pickupAddress: e.target.value })
							}
							placeholder='Address for shipping pickup'
						/>
						<p className='text-xs text-muted-foreground mt-1'>
							This address is used for shipping carriers to pick up orders
						</p>
					</div>
				</div>
			</div>

			{/* Shipping Settings */}
			<div className='bg-card border border-border rounded-lg p-6'>
				<div className='flex items-center gap-3 mb-6 pb-4 border-b border-border'>
					<div className='p-2 bg-burgundy-100 dark:bg-burgundy-900/30 rounded-lg'>
						<Truck className='h-5 w-5 text-burgundy-600' />
					</div>
					<div>
						<h2 className='text-lg font-semibold'>Shipping Options</h2>
						<p className='text-sm text-muted-foreground'>
							Configure how you ship orders to customers
						</p>
					</div>
				</div>

				<div className='space-y-4'>
					<div className='flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors'>
						<div>
							<p className='font-medium'>Standard Shipping</p>
							<p className='text-sm text-muted-foreground'>
								3-5 business days delivery
							</p>
						</div>
						<Switch
							checked={settings.shipping.standardShipping}
							onCheckedChange={checked =>
								updateSettings('shipping', { standardShipping: checked })
							}
						/>
					</div>

					<div className='flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors'>
						<div>
							<p className='font-medium'>Express Shipping</p>
							<p className='text-sm text-muted-foreground'>
								1-2 business days (higher cost)
							</p>
						</div>
						<Switch
							checked={settings.shipping.expressShipping}
							onCheckedChange={checked =>
								updateSettings('shipping', { expressShipping: checked })
							}
						/>
					</div>

					<div className='flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors'>
						<div>
							<p className='font-medium'>Local Pickup</p>
							<p className='text-sm text-muted-foreground'>
								Customer picks up at your location
							</p>
						</div>
						<Switch
							checked={settings.shipping.localPickup}
							onCheckedChange={checked =>
								updateSettings('shipping', { localPickup: checked })
							}
						/>
					</div>

					<div className='p-4 rounded-lg border border-border'>
						<div className='flex items-center justify-between mb-3'>
							<div>
								<p className='font-medium'>Free Shipping Threshold</p>
								<p className='text-sm text-muted-foreground'>
									Offer free shipping for orders above a certain amount
								</p>
							</div>
							<Switch
								checked={settings.shipping.freeShippingEnabled}
								onCheckedChange={checked =>
									updateSettings('shipping', { freeShippingEnabled: checked })
								}
							/>
						</div>
						{settings.shipping.freeShippingEnabled && (
							<div className='mt-3 pt-3 border-t border-border'>
								<label className='block text-sm font-medium mb-2'>
									Minimum order amount for free shipping
								</label>
								<div className='flex items-center gap-2'>
									<span className='text-muted-foreground'>$</span>
									<Input
										type='number'
										value={settings.shipping.freeShippingThreshold}
										onChange={e =>
											updateSettings('shipping', {
												freeShippingThreshold: Number(e.target.value),
											})
										}
										className='max-w-[150px]'
									/>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>

			{/* Notification Settings */}
			<div className='bg-card border border-border rounded-lg p-6'>
				<div className='flex items-center gap-3 mb-6 pb-4 border-b border-border'>
					<div className='p-2 bg-burgundy-100 dark:bg-burgundy-900/30 rounded-lg'>
						<Bell className='h-5 w-5 text-burgundy-600' />
					</div>
					<div>
						<h2 className='text-lg font-semibold'>Notifications</h2>
						<p className='text-sm text-muted-foreground'>
							Choose what notifications you receive
						</p>
					</div>
				</div>

				<div className='space-y-6'>
					{/* Email Notifications */}
					<div>
						<h3 className='text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3'>
							Email Notifications
						</h3>
						<div className='space-y-3'>
							<div className='flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors'>
								<div>
									<p className='font-medium'>New Order</p>
									<p className='text-sm text-muted-foreground'>
										Get notified when you receive a new order
									</p>
								</div>
								<Switch
									checked={settings.notifications.emailNewOrder}
									onCheckedChange={checked =>
										updateSettings('notifications', { emailNewOrder: checked })
									}
								/>
							</div>
							<div className='flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors'>
								<div>
									<p className='font-medium'>Order Shipped</p>
									<p className='text-sm text-muted-foreground'>
										Confirmation when order is marked as shipped
									</p>
								</div>
								<Switch
									checked={settings.notifications.emailOrderShipped}
									onCheckedChange={checked =>
										updateSettings('notifications', {
											emailOrderShipped: checked,
										})
									}
								/>
							</div>
							<div className='flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors'>
								<div>
									<p className='font-medium'>Low Stock Alert</p>
									<p className='text-sm text-muted-foreground'>
										Get alerted when product stock is running low
									</p>
								</div>
								<Switch
									checked={settings.notifications.emailLowStock}
									onCheckedChange={checked =>
										updateSettings('notifications', { emailLowStock: checked })
									}
								/>
							</div>
							<div className='flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors'>
								<div>
									<p className='font-medium'>Weekly Sales Report</p>
									<p className='text-sm text-muted-foreground'>
										Receive a weekly summary of your sales performance
									</p>
								</div>
								<Switch
									checked={settings.notifications.emailWeeklyReport}
									onCheckedChange={checked =>
										updateSettings('notifications', {
											emailWeeklyReport: checked,
										})
									}
								/>
							</div>
						</div>
					</div>

					{/* Push Notifications */}
					<div>
						<h3 className='text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-3'>
							Push Notifications
						</h3>
						<div className='space-y-3'>
							<div className='flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors'>
								<div>
									<p className='font-medium'>New Order Alert</p>
									<p className='text-sm text-muted-foreground'>
										Instant notification for new orders
									</p>
								</div>
								<Switch
									checked={settings.notifications.pushNewOrder}
									onCheckedChange={checked =>
										updateSettings('notifications', { pushNewOrder: checked })
									}
								/>
							</div>
							{MESSAGING_ENABLED && (
								<div className='flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors'>
									<div>
										<p className='font-medium'>Customer Messages</p>
										<p className='text-sm text-muted-foreground'>
											Get notified when customers send messages
										</p>
									</div>
									<Switch
										checked={settings.notifications.pushMessages}
										onCheckedChange={checked =>
											updateSettings('notifications', { pushMessages: checked })
										}
									/>
								</div>
							)}
						</div>
					</div>
				</div>
			</div>

			{/* Privacy Settings */}
			<div className='bg-card border border-border rounded-lg p-6'>
				<div className='flex items-center gap-3 mb-6 pb-4 border-b border-border'>
					<div className='p-2 bg-green-100 dark:bg-green-900/30 rounded-lg'>
						<Lock className='h-5 w-5 text-green-600' />
					</div>
					<div>
						<h2 className='text-lg font-semibold'>Privacy</h2>
						<p className='text-sm text-muted-foreground'>
							Control what information is visible to customers
						</p>
					</div>
				</div>

				<div className='space-y-3'>
					<div className='flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors'>
						<div className='flex items-start gap-3'>
							<Eye className='h-5 w-5 text-muted-foreground mt-0.5' />
							<div>
								<p className='font-medium'>Show Phone Number</p>
								<p className='text-sm text-muted-foreground'>
									Display your contact phone on your seller profile
								</p>
							</div>
						</div>
						<Switch
							checked={settings.privacy.showPhone}
							onCheckedChange={checked =>
								updateSettings('privacy', { showPhone: checked })
							}
						/>
					</div>

					{MESSAGING_ENABLED && (
						<div className='flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors'>
							<div className='flex items-start gap-3'>
								<MessageSquare className='h-5 w-5 text-muted-foreground mt-0.5' />
								<div>
									<p className='font-medium'>Allow Customer Messages</p>
									<p className='text-sm text-muted-foreground'>
										Let customers send you direct messages
									</p>
								</div>
							</div>
							<Switch
								checked={settings.privacy.allowMessages}
								onCheckedChange={checked =>
									updateSettings('privacy', { allowMessages: checked })
								}
							/>
						</div>
					)}

					<div className='flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors'>
						<div className='flex items-start gap-3'>
							<BarChart3 className='h-5 w-5 text-muted-foreground mt-0.5' />
							<div>
								<p className='font-medium'>Show Sales Statistics</p>
								<p className='text-sm text-muted-foreground'>
									Display your sales count and ratings publicly
								</p>
							</div>
						</div>
						<Switch
							checked={settings.privacy.showStats}
							onCheckedChange={checked =>
								updateSettings('privacy', { showStats: checked })
							}
						/>
					</div>
				</div>
			</div>

			{/* Save Indicator */}
			{hasChanges && (
				<div className='fixed bottom-6 left-1/2 -translate-x-1/2 bg-card border border-border shadow-lg rounded-full px-6 py-3 flex items-center gap-3 animate-in slide-in-from-bottom-4'>
					<span className='text-sm text-muted-foreground'>
						You have unsaved changes
					</span>
					<Button
						size='sm'
						onClick={handleSave}
						disabled={isSaving}
						className='bg-orange-600 hover:bg-orange-700 text-white'
					>
						<Check className='h-4 w-4 mr-1' />
						Save
					</Button>
				</div>
			)}
		</div>
	)
}

export default SettingsTab
