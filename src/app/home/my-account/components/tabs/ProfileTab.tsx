'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Edit3, User, Phone, MapPin, Loader2, Camera } from 'lucide-react'
import { useUserStore } from '@/store'
import { useGetMe } from '@/hooks'
import { useState, useEffect, useRef } from 'react'
import { toast } from 'react-toastify'
import { api } from '@/lib/axios'
import { apiEndpoints } from '@/configs/apis'

const ProfileTab = () => {
	const { user, setUser } = useUserStore()
	const { data: profileData, isLoading, refetch } = useGetMe(true)
	const userData = profileData?.result
	const fileInputRef = useRef<HTMLInputElement>(null)

	const [isEditing, setIsEditing] = useState(false)
	const [isSaving, setIsSaving] = useState(false)
	const [isUploadingAvatar, setIsUploadingAvatar] = useState(false)
	const [formData, setFormData] = useState({
		displayName: '',
		phone: '',
		location: '',
		bio: '',
	})

	// Initialize form data when profile loads (Vision structure: user.profile.*)
	useEffect(() => {
		if (userData?.profile) {
			setFormData({
				displayName: userData.profile.displayName || '',
				phone: userData.profile.phone || '',
				location: userData.profile.location || '',
				bio: userData.profile.bio || '',
			})
		}
	}, [userData])

	const handleSave = async () => {
		setIsSaving(true)
		try {
			// Update profile API expects flat fields per Vision
			await api.put(apiEndpoints.user.updateProfile, formData)
			toast.success('Profile updated successfully!')
			setIsEditing(false)
			refetch()
		} catch {
			toast.error('Failed to update profile')
		} finally {
			setIsSaving(false)
		}
	}

	const handleCancel = () => {
		setIsEditing(false)
		// Reset form to original values
		if (userData?.profile) {
			setFormData({
				displayName: userData.profile.displayName || '',
				phone: userData.profile.phone || '',
				location: userData.profile.location || '',
				bio: userData.profile.bio || '',
			})
		}
	}

	const handleAvatarClick = () => {
		fileInputRef.current?.click()
	}

	const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0]
		if (!file) return

		// Validate file type
		if (!file.type.startsWith('image/')) {
			toast.error('Please select an image file')
			return
		}

		// Validate file size (max 5MB)
		if (file.size > 5 * 1024 * 1024) {
			toast.error('Image must be less than 5MB')
			return
		}

		setIsUploadingAvatar(true)
		try {
			const formDataUpload = new FormData()
			formDataUpload.append('file', file)

			const response = await api.patch(apiEndpoints.user.updateAvatar, formDataUpload, {
				headers: { 'Content-Type': 'multipart/form-data' },
			})

			toast.success('Avatar updated successfully!')
			refetch()

			// Update store with new avatar (Vision: result.avatarUrl)
			if (response.data?.result?.avatarUrl && user) {
				setUser({
					...user,
					profile: {
						...user.profile,
						avatar: response.data.result.avatarUrl,
					},
				})
			}
		} catch {
			toast.error('Failed to upload avatar')
		} finally {
			setIsUploadingAvatar(false)
			// Reset input so same file can be selected again
			if (fileInputRef.current) {
				fileInputRef.current.value = ''
			}
		}
	}

	const getInitials = () => {
		if (userData?.profile?.displayName) {
			return userData.profile.displayName
				.split(' ')
				.map((n) => n[0])
				.join('')
				.toUpperCase()
				.slice(0, 2)
		}
		if (userData?.username) {
			return userData.username.slice(0, 2).toUpperCase()
		}
		return 'U'
	}

	if (isLoading) {
		return (
			<section className="relative flex flex-col gap-6 md:gap-8 p-4 md:p-6">
				<div className="flex flex-col gap-3 items-center md:items-start">
					<Skeleton className="h-8 w-64" />
					<Skeleton className="h-5 w-48" />
				</div>
				<div className="flex flex-col items-center justify-center gap-4 py-4">
					<Skeleton className="w-24 h-24 md:w-36 md:h-36 rounded-full" />
					<Skeleton className="h-7 w-40" />
					<Skeleton className="h-5 w-48" />
				</div>
				<Card>
					<CardContent className="p-6 md:p-8">
						<div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
							{[...Array(4)].map((_, i) => (
								<div key={i} className="flex flex-col gap-3">
									<Skeleton className="h-5 w-24" />
									<Skeleton className="h-11 w-full md:max-w-md" />
								</div>
							))}
						</div>
					</CardContent>
				</Card>
			</section>
		)
	}

	return (
		<section className="relative flex flex-col gap-6 md:gap-8 p-4 md:p-6">
			{/* Header */}
			<div className="flex flex-col gap-3 items-center md:items-start">
				<div className="flex items-center gap-3">
					<div className="p-2 bg-neutral-100 rounded-lg">
						<User className="w-5 h-5 text-neutral-700" />
					</div>
					<h1 className="text-2xl font-bold text-neutral-800 tracking-tight">Profile Information</h1>
				</div>
				<p className="text-neutral-600 text-sm text-center md:text-left">
					Manage your personal information and account settings
				</p>
				<div className="w-full h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent"></div>
			</div>

			{/* Profile Section */}
			<div className="flex flex-col items-center justify-center gap-4 md:gap-6 py-4">
				<div className="relative group">
					<Avatar className="w-24 h-24 md:w-36 md:h-36 rounded-full shadow-lg border-4 border-white ring-2 ring-neutral-100 transition-all duration-300 group-hover:ring-neutral-300">
						<AvatarImage
							src={userData?.profile?.avatar ?? undefined}
							className="rounded-full object-cover"
							alt="Profile picture"
						/>
						<AvatarFallback className="text-2xl font-semibold bg-gradient-to-br from-neutral-100 to-neutral-200">
							{getInitials()}
						</AvatarFallback>
					</Avatar>

					{/* Hidden file input */}
					<input ref={fileInputRef} type="file" accept="image/*" onChange={handleAvatarUpload} className="hidden" />

					<Button
						size="icon"
						onClick={handleAvatarClick}
						disabled={isUploadingAvatar}
						className="absolute bottom-2 right-2 rounded-full w-8 h-8 md:w-10 md:h-10
						bg-neutral-800 hover:bg-neutral-700 text-white shadow-lg
						transition-all duration-300 hover:scale-105 border-2 border-white
						disabled:opacity-70 disabled:cursor-not-allowed"
					>
						{isUploadingAvatar ? <Loader2 className="w-4 h-4 animate-spin" /> : <Camera className="w-4 h-4" />}
					</Button>
				</div>

				<div className="flex flex-col items-center justify-center text-center space-y-1">
					<h1 className="text-xl md:text-2xl font-semibold text-neutral-800 tracking-tight">
						{userData?.profile?.displayName || userData?.username || 'User'}
					</h1>
					{userData?.profile?.location && (
						<p className="text-neutral-500 text-sm flex items-center gap-1">
							<MapPin className="w-3 h-3" />
							{userData.profile.location}
						</p>
					)}
					{userData?.accountType && (
						<span className="text-xs px-2 py-1 bg-indigo-100 text-indigo-700 rounded-full">
							{userData.accountType}
						</span>
					)}
				</div>
			</div>

			{/* Form Section */}
			<Card className="border border-neutral-200 shadow-sm hover:shadow-md transition-shadow duration-300">
				<CardContent className="p-6 md:p-8">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
						{/* Display Name */}
						<div className="flex flex-col gap-3">
							<Label className="text-neutral-700 font-medium flex items-center gap-2">
								<User className="w-4 h-4" />
								Display Name
							</Label>
							<Input
								placeholder="Enter your display name"
								className="bg-white border-neutral-300 focus-visible:ring-neutral-400 
								transition-colors duration-200 h-11 rounded-lg max-w-full md:max-w-md"
								value={formData.displayName}
								onChange={(e) => setFormData({ ...formData, displayName: e.target.value })}
								disabled={!isEditing}
							/>
						</div>

						{/* Phone Number */}
						<div className="flex flex-col gap-3">
							<Label className="text-neutral-700 font-medium flex items-center gap-2">
								<Phone className="w-4 h-4" />
								Phone Number
							</Label>
							<Input
								placeholder="Enter your phone number"
								className="bg-white border-neutral-300 focus-visible:ring-neutral-400 
								transition-colors duration-200 h-11 rounded-lg max-w-full md:max-w-md"
								value={formData.phone}
								onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
								disabled={!isEditing}
							/>
						</div>

						{/* Location */}
						<div className="flex flex-col gap-3">
							<Label className="text-neutral-700 font-medium flex items-center gap-2">
								<MapPin className="w-4 h-4" />
								Location
							</Label>
							<Input
								placeholder="City, Country"
								className="bg-white border-neutral-300 focus-visible:ring-neutral-400 
								transition-colors duration-200 h-11 rounded-lg max-w-full md:max-w-md"
								value={formData.location}
								onChange={(e) => setFormData({ ...formData, location: e.target.value })}
								disabled={!isEditing}
							/>
						</div>

						{/* Bio */}
						<div className="flex flex-col gap-3 md:col-span-2">
							<Label className="text-neutral-700 font-medium flex items-center gap-2">
								<Edit3 className="w-4 h-4" />
								Bio
							</Label>
							<textarea
								placeholder="Tell us about yourself..."
								className="bg-white border border-neutral-300 focus-visible:ring-neutral-400 
								transition-colors duration-200 rounded-lg max-w-full p-3 min-h-[100px] resize-none
								focus:outline-none focus:ring-2 focus:ring-neutral-400 disabled:opacity-50 disabled:cursor-not-allowed"
								value={formData.bio}
								onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
								disabled={!isEditing}
							/>
						</div>
					</div>

					{/* Action Buttons */}
					<div className="flex flex-col sm:flex-row gap-3 pt-6 mt-4 border-t border-neutral-100">
						{isEditing ? (
							<>
								<Button
									onClick={handleSave}
									disabled={isSaving}
									className="bg-neutral-800 hover:bg-neutral-700 
									text-white font-medium rounded-lg shadow-md transition-all duration-300 
									hover:shadow-lg px-6 py-2.5"
								>
									{isSaving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
									{isSaving ? 'Saving...' : 'Save Changes'}
								</Button>
								<Button
									variant="outline"
									onClick={handleCancel}
									disabled={isSaving}
									className="border-neutral-300 text-neutral-700 font-medium 
									rounded-lg hover:bg-neutral-50 transition-all duration-200 px-6 py-2.5"
								>
									Cancel
								</Button>
							</>
						) : (
							<Button
								onClick={() => setIsEditing(true)}
								className="bg-neutral-800 hover:bg-neutral-700 
								text-white font-medium rounded-lg shadow-md transition-all duration-300 
								hover:shadow-lg px-6 py-2.5"
							>
								Edit Profile
							</Button>
						)}
					</div>
				</CardContent>
			</Card>

			{/* Additional Info */}
			{userData?.profile?.joinedAt && (
				<div className="text-center text-sm text-neutral-500 pt-4">
					Member since{' '}
					{new Date(userData.profile.joinedAt).toLocaleDateString('en-US', {
						month: 'long',
						year: 'numeric',
					})}
				</div>
			)}
		</section>
	)
}

export default ProfileTab
