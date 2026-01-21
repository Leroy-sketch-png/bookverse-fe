'use client'

import { useState } from 'react'
import {
	MapPin,
	Plus,
	Pencil,
	Trash2,
	Star,
	Loader2,
	AlertTriangle,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Skeleton } from '@/components/ui/skeleton'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog'
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from '@/components/ui/alert-dialog'

import {
	useShippingAddresses,
	useCreateShippingAddress,
	useUpdateShippingAddress,
	useDeleteShippingAddress,
	useSetDefaultAddress,
} from '@/hooks/use-checkout'
import type { ShippingAddressData, CreateShippingAddressRequest } from '@/lib/@types/checkout.type'

const emptyAddress: CreateShippingAddressRequest = {
	fullName: '',
	phoneNumber: '',
	addressLine1: '',
	addressLine2: '',
	city: '',
	postalCode: '',
	country: 'Vietnam',
	isDefault: false,
}

export default function AddressTab() {
	const { data: addresses, isLoading, error } = useShippingAddresses()
	const createAddress = useCreateShippingAddress()
	const updateAddress = useUpdateShippingAddress()
	const deleteAddress = useDeleteShippingAddress()
	const setDefaultAddress = useSetDefaultAddress()

	const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
	const [editingAddress, setEditingAddress] = useState<ShippingAddressData | null>(null)
	const [formData, setFormData] = useState<CreateShippingAddressRequest>(emptyAddress)

	const handleOpenAddDialog = () => {
		setFormData(emptyAddress)
		setEditingAddress(null)
		setIsAddDialogOpen(true)
	}

	const handleOpenEditDialog = (address: ShippingAddressData) => {
		setFormData({
			fullName: address.fullName,
			phoneNumber: address.phoneNumber,
			addressLine1: address.addressLine1,
			addressLine2: address.addressLine2 || '',
			city: address.city,
			postalCode: address.postalCode,
			country: address.country,
			isDefault: address.isDefault,
		})
		setEditingAddress(address)
		setIsAddDialogOpen(true)
	}

	const handleCloseDialog = () => {
		setIsAddDialogOpen(false)
		setEditingAddress(null)
		setFormData(emptyAddress)
	}

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault()
		try {
			if (editingAddress) {
				await updateAddress.mutateAsync({
					id: editingAddress.id,
					updates: formData,
				})
			} else {
				await createAddress.mutateAsync(formData)
			}
			handleCloseDialog()
		} catch {
			// Error handled by hooks
		}
	}

	const handleDelete = async (id: number) => {
		try {
			await deleteAddress.mutateAsync(id)
		} catch {
			// Error handled by hook
		}
	}

	const handleSetDefault = async (id: number) => {
		try {
			await setDefaultAddress.mutateAsync(id)
		} catch {
			// Error handled by hook
		}
	}

	// Loading skeleton
	if (isLoading) {
		return (
			<div className='md:p-6 md:max-w-4xl md:mx-auto space-y-6'>
				<div className='flex justify-between items-center'>
					<div>
						<Skeleton className='h-8 w-48 mb-2' />
						<Skeleton className='h-5 w-64' />
					</div>
					<Skeleton className='h-10 w-32' />
				</div>
				<div className='grid gap-4 md:grid-cols-2'>
					{[...Array(4)].map((_, i) => (
						<Skeleton key={i} className='h-40' />
					))}
				</div>
			</div>
		)
	}

	// Error state
	if (error) {
		return (
			<div className='md:p-6 md:max-w-4xl md:mx-auto'>
				<div className='flex flex-col items-center justify-center py-16 text-center'>
					<AlertTriangle className='w-16 h-16 text-red-400 mb-4' />
					<h2 className='text-xl font-semibold text-charcoal mb-2'>
						Failed to load addresses
					</h2>
					<p className='text-walnut mb-4'>
						Something went wrong. Please try again.
					</p>
					<Button onClick={() => window.location.reload()}>Retry</Button>
				</div>
			</div>
		)
	}

	const addressList = addresses || []

	return (
		<div className='md:p-6 md:max-w-4xl md:mx-auto space-y-6'>
			{/* Header */}
			<div className='flex flex-col md:flex-row md:justify-between md:items-center gap-4'>
				<div>
					<div className='flex items-center gap-2'>
						<div className='p-2 bg-neutral-100 rounded-lg'>
							<MapPin className='w-5 h-5 text-neutral-700' />
						</div>
						<h1 className='text-2xl font-bold'>Shipping Addresses</h1>
					</div>
					<p className='text-muted-foreground mt-1'>
						Manage your delivery addresses
					</p>
				</div>

				<Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
					<DialogTrigger asChild>
						<Button onClick={handleOpenAddDialog} className='gap-2'>
							<Plus className='w-4 h-4' />
							Add Address
						</Button>
					</DialogTrigger>
					<DialogContent className='sm:max-w-lg'>
						<form onSubmit={handleSubmit}>
							<DialogHeader>
								<DialogTitle>
									{editingAddress ? 'Edit Address' : 'Add New Address'}
								</DialogTitle>
								<DialogDescription>
									{editingAddress
										? 'Update your delivery address details.'
										: 'Enter your delivery address details.'}
								</DialogDescription>
							</DialogHeader>

							<div className='grid gap-4 py-4'>
								<div className='grid gap-2'>
									<Label htmlFor='fullName'>Full Name</Label>
									<Input
										id='fullName'
										value={formData.fullName}
										onChange={(e) =>
											setFormData({ ...formData, fullName: e.target.value })
										}
										placeholder='John Doe'
										required
									/>
								</div>
								<div className='grid gap-2'>
									<Label htmlFor='phoneNumber'>Phone Number</Label>
									<Input
										id='phoneNumber'
										value={formData.phoneNumber}
										onChange={(e) =>
											setFormData({ ...formData, phoneNumber: e.target.value })
										}
										placeholder='+84 123 456 789'
										required
									/>
								</div>
								<div className='grid gap-2'>
									<Label htmlFor='addressLine1'>Address Line 1</Label>
									<Input
										id='addressLine1'
										value={formData.addressLine1}
										onChange={(e) =>
											setFormData({ ...formData, addressLine1: e.target.value })
										}
										placeholder='123 Main Street'
										required
									/>
								</div>
								<div className='grid gap-2'>
									<Label htmlFor='addressLine2'>Address Line 2 (Optional)</Label>
									<Input
										id='addressLine2'
										value={formData.addressLine2 || ''}
										onChange={(e) =>
											setFormData({ ...formData, addressLine2: e.target.value })
										}
										placeholder='Apt, suite, unit, etc.'
									/>
								</div>
								<div className='grid grid-cols-2 gap-4'>
									<div className='grid gap-2'>
										<Label htmlFor='city'>City</Label>
										<Input
											id='city'
											value={formData.city}
											onChange={(e) =>
												setFormData({ ...formData, city: e.target.value })
											}
											placeholder='Ho Chi Minh City'
											required
										/>
									</div>
									<div className='grid gap-2'>
										<Label htmlFor='postalCode'>Postal Code</Label>
										<Input
											id='postalCode'
											value={formData.postalCode}
											onChange={(e) =>
												setFormData({ ...formData, postalCode: e.target.value })
											}
											placeholder='70000'
											required
										/>
									</div>
								</div>
								<div className='grid gap-2'>
									<Label htmlFor='country'>Country</Label>
									<Input
										id='country'
										value={formData.country}
										onChange={(e) =>
											setFormData({ ...formData, country: e.target.value })
										}
										placeholder='Vietnam'
										required
									/>
								</div>
								<div className='flex items-center space-x-2'>
									<Checkbox
										id='isDefault'
										checked={formData.isDefault}
										onCheckedChange={(checked) =>
											setFormData({ ...formData, isDefault: checked === true })
										}
									/>
									<Label htmlFor='isDefault' className='font-normal'>
										Set as default address
									</Label>
								</div>
							</div>

							<DialogFooter>
								<Button
									type='button'
									variant='outline'
									onClick={handleCloseDialog}
								>
									Cancel
								</Button>
								<Button
									type='submit'
									disabled={createAddress.isPending || updateAddress.isPending}
								>
									{(createAddress.isPending || updateAddress.isPending) && (
										<Loader2 className='w-4 h-4 mr-2 animate-spin' />
									)}
									{editingAddress ? 'Save Changes' : 'Add Address'}
								</Button>
							</DialogFooter>
						</form>
					</DialogContent>
				</Dialog>
			</div>

			{/* Address Cards */}
			{addressList.length === 0 ? (
				<Card className='border-dashed'>
					<CardContent className='flex flex-col items-center justify-center py-12'>
						<MapPin className='w-12 h-12 text-stone mb-4' />
						<h3 className='font-medium text-lg mb-1'>No addresses yet</h3>
						<p className='text-muted-foreground text-sm mb-4'>
							Add your first delivery address to get started.
						</p>
						<Button onClick={handleOpenAddDialog} variant='outline' className='gap-2'>
							<Plus className='w-4 h-4' />
							Add Address
						</Button>
					</CardContent>
				</Card>
			) : (
				<div className='grid gap-4 md:grid-cols-2'>
					{addressList.map((address) => (
						<Card
							key={address.id}
							className={address.isDefault ? 'border-primary' : ''}
						>
							<CardHeader className='pb-2'>
								<div className='flex items-start justify-between'>
									<div className='flex items-center gap-2'>
										<CardTitle className='text-base'>{address.fullName}</CardTitle>
										{address.isDefault && (
											<Badge variant='secondary' className='text-xs'>
												<Star className='w-3 h-3 mr-1 fill-current' />
												Default
											</Badge>
										)}
									</div>
									<div className='flex gap-1'>
										<Button
											size='icon'
											variant='ghost'
											className='h-8 w-8'
											onClick={() => handleOpenEditDialog(address)}
											aria-label='Edit address'
										>
											<Pencil className='w-4 h-4' />
										</Button>
										<AlertDialog>
											<AlertDialogTrigger asChild>
												<Button
													size='icon'
													variant='ghost'
													className='h-8 w-8 text-destructive hover:text-destructive'
													aria-label='Delete address'
												>
													<Trash2 className='w-4 h-4' />
												</Button>
											</AlertDialogTrigger>
											<AlertDialogContent>
												<AlertDialogHeader>
													<AlertDialogTitle>Delete Address?</AlertDialogTitle>
													<AlertDialogDescription>
														This will permanently delete this shipping address.
														This action cannot be undone.
													</AlertDialogDescription>
												</AlertDialogHeader>
												<AlertDialogFooter>
													<AlertDialogCancel disabled={deleteAddress.isPending}>Cancel</AlertDialogCancel>
													<AlertDialogAction
														onClick={() => handleDelete(address.id)}
														className='bg-destructive text-destructive-foreground hover:bg-destructive/90'
														disabled={deleteAddress.isPending}
													>
														{deleteAddress.isPending ? 'Deleting...' : 'Delete'}
													</AlertDialogAction>
												</AlertDialogFooter>
											</AlertDialogContent>
										</AlertDialog>
									</div>
								</div>
							</CardHeader>
							<CardContent className='text-sm text-muted-foreground space-y-1'>
								<p>{address.phoneNumber}</p>
								<p>{address.addressLine1}</p>
								{address.addressLine2 && <p>{address.addressLine2}</p>}
								<p>
									{address.city}, {address.postalCode}
								</p>
								<p>{address.country}</p>
								{!address.isDefault && (
									<Button
										variant='link'
										size='sm'
										className='p-0 h-auto mt-2'
										onClick={() => handleSetDefault(address.id)}
										disabled={setDefaultAddress.isPending}
									>
										{setDefaultAddress.isPending ? (
											<Loader2 className='w-3 h-3 mr-1 animate-spin' />
										) : (
											<Star className='w-3 h-3 mr-1' />
										)}
										Set as default
									</Button>
								)}
							</CardContent>
						</Card>
					))}
				</div>
			)}
		</div>
	)
}
