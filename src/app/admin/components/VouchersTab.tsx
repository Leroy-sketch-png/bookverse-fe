'use client'

import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { api } from '@/lib/axios'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@/components/ui/dialog'
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Skeleton } from '@/components/ui/skeleton'
import { Plus, Pencil, Trash2, Ticket, Percent, Coins } from 'lucide-react'
import { toast } from 'react-toastify'
import { formatCurrency } from '@/lib/utils'

interface Voucher {
	id: number
	code: string
	discountType: 'PERCENTAGE' | 'FIXED_AMOUNT'
	discountValue: number
	minOrderValue: number | null
	description: string | null
	validFrom: string
	validTo: string
	maxUsagePerUser: number
	isActive: boolean
}

interface VoucherFormData {
	code: string
	discountType: 'PERCENTAGE' | 'FIXED_AMOUNT'
	discountValue: string
	minOrderValue: string
	description: string
	validTo: string
	maxUsagePerUser: string
}

const initialFormData: VoucherFormData = {
	code: '',
	discountType: 'PERCENTAGE',
	discountValue: '',
	minOrderValue: '',
	description: '',
	validTo: '',
	maxUsagePerUser: '1',
}

export default function VouchersTab() {
	const queryClient = useQueryClient()
	const [isDialogOpen, setIsDialogOpen] = useState(false)
	const [editingVoucher, setEditingVoucher] = useState<Voucher | null>(null)
	const [deleteVoucherId, setDeleteVoucherId] = useState<number | null>(null)
	const [formData, setFormData] = useState<VoucherFormData>(initialFormData)

	// Fetch all vouchers
	const { data: vouchers, isLoading } = useQuery({
		queryKey: ['admin', 'vouchers'],
		queryFn: async () => {
			const { data } = await api.get<{ result: Voucher[] }>('/vouchers')
			return data.result
		},
	})

	// Create voucher mutation
	const createMutation = useMutation({
		mutationFn: async (data: VoucherFormData) => {
			const payload = {
				code: data.code.toUpperCase(),
				discountType: data.discountType,
				discountValue: parseFloat(data.discountValue),
				minOrderValue: data.minOrderValue ? parseFloat(data.minOrderValue) : null,
				description: data.description || null,
				validTo: new Date(data.validTo).toISOString(),
				maxUsagePerUser: parseInt(data.maxUsagePerUser),
			}
			await api.post('/vouchers', payload)
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['admin', 'vouchers'] })
			toast.success('Voucher created successfully!')
			handleCloseDialog()
		},
		onError: (error: Error & { response?: { data?: { message?: string } } }) => {
			toast.error(error.response?.data?.message || 'Failed to create voucher')
		},
	})

	// Update voucher mutation
	const updateMutation = useMutation({
		mutationFn: async ({ id, data }: { id: number; data: VoucherFormData }) => {
			const payload = {
				code: data.code.toUpperCase(),
				discountType: data.discountType,
				discountValue: parseFloat(data.discountValue),
				minOrderValue: data.minOrderValue ? parseFloat(data.minOrderValue) : null,
				description: data.description || null,
				validTo: new Date(data.validTo).toISOString(),
				maxUsagePerUser: parseInt(data.maxUsagePerUser),
			}
			await api.put(`/vouchers/${id}`, payload)
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['admin', 'vouchers'] })
			toast.success('Voucher updated successfully!')
			handleCloseDialog()
		},
		onError: (error: Error & { response?: { data?: { message?: string } } }) => {
			toast.error(error.response?.data?.message || 'Failed to update voucher')
		},
	})

	// Delete voucher mutation
	const deleteMutation = useMutation({
		mutationFn: async (id: number) => {
			await api.delete(`/vouchers/${id}`)
		},
		onSuccess: () => {
			queryClient.invalidateQueries({ queryKey: ['admin', 'vouchers'] })
			toast.success('Voucher deleted successfully!')
			setDeleteVoucherId(null)
		},
		onError: (error: Error & { response?: { data?: { message?: string } } }) => {
			toast.error(error.response?.data?.message || 'Failed to delete voucher')
		},
	})

	const handleOpenCreate = () => {
		setEditingVoucher(null)
		setFormData(initialFormData)
		setIsDialogOpen(true)
	}

	const handleOpenEdit = (voucher: Voucher) => {
		setEditingVoucher(voucher)
		setFormData({
			code: voucher.code,
			discountType: voucher.discountType,
			discountValue: voucher.discountValue.toString(),
			minOrderValue: voucher.minOrderValue?.toString() || '',
			description: voucher.description || '',
			validTo: voucher.validTo.split('T')[0],
			maxUsagePerUser: voucher.maxUsagePerUser.toString(),
		})
		setIsDialogOpen(true)
	}

	const handleCloseDialog = () => {
		setIsDialogOpen(false)
		setEditingVoucher(null)
		setFormData(initialFormData)
	}

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault()
		if (editingVoucher) {
			updateMutation.mutate({ id: editingVoucher.id, data: formData })
		} else {
			createMutation.mutate(formData)
		}
	}

	const isExpired = (validTo: string) => new Date(validTo) < new Date()

	if (isLoading) {
		return (
			<div className="space-y-4">
				{[1, 2, 3].map((i) => (
					<Skeleton key={i} className="h-20 w-full bg-slate-700" />
				))}
			</div>
		)
	}

	return (
		<div className="space-y-6">
			{/* Header */}
			<div className="flex items-center justify-between">
				<div>
					<h2 className="text-xl font-semibold text-white">Vouchers</h2>
					<p className="text-sm text-slate-400">Manage discount vouchers for customers</p>
				</div>
				<Button onClick={handleOpenCreate} className="bg-sky-600 hover:bg-sky-700">
					<Plus className="w-4 h-4 mr-2" />
					Create Voucher
				</Button>
			</div>

			{/* Vouchers List */}
			{vouchers?.length === 0 ? (
				<div className="text-center py-12">
					<Ticket className="w-12 h-12 text-slate-500 mx-auto mb-4" />
					<h3 className="text-lg font-medium text-slate-300">No vouchers yet</h3>
					<p className="text-sm text-slate-500 mt-1">Create your first voucher to offer discounts</p>
				</div>
			) : (
				<div className="grid gap-4">
					{vouchers?.map((voucher) => (
						<div
							key={voucher.id}
							className={`p-4 rounded-lg border ${
								isExpired(voucher.validTo)
									? 'bg-slate-800/50 border-slate-700/50 opacity-60'
									: 'bg-slate-800 border-slate-700'
							}`}
						>
							<div className="flex items-center justify-between">
								<div className="flex items-center gap-4">
									<div className={`p-2 rounded-lg ${
										voucher.discountType === 'PERCENTAGE'
											? 'bg-purple-500/20 text-purple-400'
											: 'bg-green-500/20 text-green-400'
									}`}>
										{voucher.discountType === 'PERCENTAGE' ? (
											<Percent className="w-5 h-5" />
										) : (
											<Coins className="w-5 h-5" />
										)}
									</div>
									<div>
										<div className="flex items-center gap-2">
											<span className="font-mono font-bold text-lg text-white">
												{voucher.code}
											</span>
											{isExpired(voucher.validTo) && (
												<span className="text-xs px-2 py-0.5 bg-red-500/20 text-red-400 rounded">
													Expired
												</span>
											)}
										</div>
										<p className="text-sm text-slate-400">
											{voucher.discountType === 'PERCENTAGE'
												? `${voucher.discountValue}% off`
												: `${formatCurrency(voucher.discountValue)} off`}
											{voucher.minOrderValue && (
												<span className="ml-2">
													(min: {formatCurrency(voucher.minOrderValue)})
												</span>
											)}
										</p>
									</div>
								</div>
								<div className="flex items-center gap-2">
									<span className="text-xs text-slate-500">
										Valid until {new Date(voucher.validTo).toLocaleDateString()}
									</span>
									<Button
										variant="ghost"
										size="sm"
										onClick={() => handleOpenEdit(voucher)}
										className="text-slate-400 hover:text-white"
									>
										<Pencil className="w-4 h-4" />
									</Button>
									<Button
										variant="ghost"
										size="sm"
										onClick={() => setDeleteVoucherId(voucher.id)}
										className="text-red-400 hover:text-red-300"
									>
										<Trash2 className="w-4 h-4" />
									</Button>
								</div>
							</div>
						</div>
					))}
				</div>
			)}

			{/* Create/Edit Dialog */}
			<Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
				<DialogContent className="bg-slate-800 border-slate-700 text-white">
					<DialogHeader>
						<DialogTitle className="text-white">
							{editingVoucher ? 'Edit Voucher' : 'Create Voucher'}
						</DialogTitle>
						<DialogDescription className="text-slate-400">
							{editingVoucher
								? 'Update the voucher details below.'
								: 'Fill in the details to create a new voucher.'}
						</DialogDescription>
					</DialogHeader>
					<form onSubmit={handleSubmit} className="space-y-4">
						<div className="grid grid-cols-2 gap-4">
							<div className="space-y-2">
								<Label>Voucher Code</Label>
								<Input
									value={formData.code}
									onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
									placeholder="e.g. SUMMER20"
									className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
									required
								/>
							</div>
							<div className="space-y-2">
								<Label>Discount Type</Label>
								<Select
									value={formData.discountType}
									onValueChange={(value: 'PERCENTAGE' | 'FIXED_AMOUNT') =>
										setFormData({ ...formData, discountType: value })
									}
								>
									<SelectTrigger className="bg-slate-700 border-slate-600 text-white">
										<SelectValue />
									</SelectTrigger>
									<SelectContent className="bg-slate-700 border-slate-600 text-white">
										<SelectItem value="PERCENTAGE">Percentage (%)</SelectItem>
										<SelectItem value="FIXED_AMOUNT">Fixed Amount ($)</SelectItem>
									</SelectContent>
								</Select>
							</div>
						</div>
						<div className="grid grid-cols-2 gap-4">
							<div className="space-y-2">
								<Label>
									Discount Value {formData.discountType === 'PERCENTAGE' ? '(%)' : '($)'}
								</Label>
								<Input
									type="number"
									value={formData.discountValue}
									onChange={(e) => setFormData({ ...formData, discountValue: e.target.value })}
									placeholder={formData.discountType === 'PERCENTAGE' ? 'e.g. 20' : 'e.g. 50000'}
									className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
									min="0"
									step="0.01"
									required
								/>
							</div>
							<div className="space-y-2">
								<Label>Minimum Order Value ($)</Label>
								<Input
									type="number"
									value={formData.minOrderValue}
									onChange={(e) => setFormData({ ...formData, minOrderValue: e.target.value })}
									placeholder="Optional"
									className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
									min="0"
									step="0.01"
								/>
							</div>
						</div>
						<div className="grid grid-cols-2 gap-4">
							<div className="space-y-2">
								<Label>Valid Until</Label>
								<Input
									type="date"
									value={formData.validTo}
									onChange={(e) => setFormData({ ...formData, validTo: e.target.value })}
									className="bg-slate-700 border-slate-600 text-white"
									required
								/>
							</div>
							<div className="space-y-2">
								<Label>Max Uses Per User</Label>
								<Input
									type="number"
									value={formData.maxUsagePerUser}
									onChange={(e) => setFormData({ ...formData, maxUsagePerUser: e.target.value })}
									className="bg-slate-700 border-slate-600 text-white"
									min="1"
									required
								/>
							</div>
						</div>
						<div className="space-y-2">
							<Label>Description (optional)</Label>
							<Input
								value={formData.description}
								onChange={(e) => setFormData({ ...formData, description: e.target.value })}
								placeholder="e.g. Summer sale discount"
								className="bg-slate-700 border-slate-600 text-white placeholder:text-slate-400"
							/>
						</div>
						<DialogFooter>
							<Button 
								type="button" 
								variant="outline" 
								onClick={handleCloseDialog}
								disabled={createMutation.isPending || updateMutation.isPending}
							>
								Cancel
							</Button>
							<Button
								type="submit"
								disabled={createMutation.isPending || updateMutation.isPending}
								className="bg-sky-600 hover:bg-sky-700"
							>
								{createMutation.isPending || updateMutation.isPending
									? 'Saving...'
									: editingVoucher
									? 'Update'
									: 'Create'}
							</Button>
						</DialogFooter>
					</form>
				</DialogContent>
			</Dialog>

			{/* Delete Confirmation Dialog */}
			<AlertDialog open={deleteVoucherId !== null} onOpenChange={() => setDeleteVoucherId(null)}>
				<AlertDialogContent className="bg-slate-800 border-slate-700">
					<AlertDialogHeader>
						<AlertDialogTitle className="text-white">Delete Voucher?</AlertDialogTitle>
						<AlertDialogDescription className="text-slate-400">
							This action cannot be undone. The voucher will be permanently deleted.
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel 
							className="bg-slate-700 text-white hover:bg-slate-600"
							disabled={deleteMutation.isPending}
						>
							Cancel
						</AlertDialogCancel>
						<AlertDialogAction
							onClick={() => deleteVoucherId && deleteMutation.mutate(deleteVoucherId)}
							disabled={deleteMutation.isPending}
							className="bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed"
						>
							{deleteMutation.isPending ? 'Deleting...' : 'Delete'}
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	)
}
