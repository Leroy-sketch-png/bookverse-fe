'use client'

import { useState } from 'react'
import { format } from 'date-fns'
import {
	Search,
	ChevronLeft,
	ChevronRight,
	Shield,
	ShieldOff,
	UserCog,
	Users,
	MoreHorizontal,
	Ban,
	Check,
	Loader2,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Skeleton } from '@/components/ui/skeleton'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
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
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'

import {
	useAdminUsers,
	useAssignRole,
	useRemoveRole,
	useSuspendUser,
	useReactivateUser,
} from '@/hooks/use-admin'
import type { AdminUser, RoleName } from '@/lib/@types/admin.type'

const ROLES: { value: RoleName; label: string; color: string }[] = [
	{ value: 'ROLE_USER', label: 'User', color: 'bg-slate-100 text-slate-700' },
	{ value: 'ROLE_SELLER', label: 'Seller', color: 'bg-blue-100 text-blue-700' },
	{ value: 'ROLE_PRO_SELLER', label: 'PRO Seller', color: 'bg-amber-100 text-amber-700' },
	{ value: 'ROLE_MODERATOR', label: 'Moderator', color: 'bg-purple-100 text-purple-700' },
	{ value: 'ROLE_ADMIN', label: 'Admin', color: 'bg-red-100 text-red-700' },
]

export default function UsersTab() {
	const [page, setPage] = useState(1)
	const [search, setSearch] = useState('')
	const [searchInput, setSearchInput] = useState('')
	const [roleFilter, setRoleFilter] = useState<RoleName | 'all'>('all')

	// Dialogs
	const [suspendDialog, setSuspendDialog] = useState<{ open: boolean; user: AdminUser | null }>({
		open: false,
		user: null,
	})
	const [suspendReason, setSuspendReason] = useState('')
	const [reactivateDialog, setReactivateDialog] = useState<{ open: boolean; user: AdminUser | null }>({
		open: false,
		user: null,
	})
	const [roleDialog, setRoleDialog] = useState<{
		open: boolean
		user: AdminUser | null
		action: 'add' | 'remove'
		role: RoleName | null
	}>({ open: false, user: null, action: 'add', role: null })

	const { data, isLoading, error } = useAdminUsers({
		page,
		limit: 15,
		search: search || undefined,
		role: roleFilter !== 'all' ? roleFilter : undefined,
	})

	const assignRole = useAssignRole()
	const removeRoleMutation = useRemoveRole()
	const suspendUserMutation = useSuspendUser()
	const reactivateUserMutation = useReactivateUser()

	const handleSearch = (e: React.FormEvent) => {
		e.preventDefault()
		setSearch(searchInput)
		setPage(1)
	}

	const handleSuspend = () => {
		if (!suspendDialog.user) return
		suspendUserMutation.mutate(
			{ userId: suspendDialog.user.id, reason: suspendReason },
			{
				onSuccess: () => {
					setSuspendDialog({ open: false, user: null })
					setSuspendReason('')
				},
			}
		)
	}

	const handleReactivate = () => {
		if (!reactivateDialog.user) return
		reactivateUserMutation.mutate(reactivateDialog.user.id, {
			onSuccess: () => setReactivateDialog({ open: false, user: null }),
		})
	}

	const handleRoleAction = () => {
		if (!roleDialog.user || !roleDialog.role) return
		if (roleDialog.action === 'add') {
			assignRole.mutate(
				{ userId: roleDialog.user.id, role: roleDialog.role },
				{
					onSuccess: () => setRoleDialog({ open: false, user: null, action: 'add', role: null }),
				}
			)
		} else {
			removeRoleMutation.mutate(
				{ userId: roleDialog.user.id, role: roleDialog.role },
				{
					onSuccess: () => setRoleDialog({ open: false, user: null, action: 'add', role: null }),
				}
			)
		}
	}

	const getRoleBadge = (roleName: RoleName) => {
		const role = ROLES.find((r) => r.value === roleName)
		return role ? (
			<Badge key={roleName} className={`${role.color} text-xs`}>
				{role.label}
			</Badge>
		) : null
	}

	if (isLoading) {
		return (
			<div className='space-y-4'>
				<div className='flex gap-4'>
					<Skeleton className='h-10 flex-1' />
					<Skeleton className='h-10 w-32' />
				</div>
				<Card>
					<CardContent className='p-0'>
						{[...Array(5)].map((_, i) => (
							<div key={i} className='flex items-center gap-4 p-4 border-b'>
								<Skeleton className='h-10 w-10 rounded-full' />
								<div className='flex-1 space-y-2'>
									<Skeleton className='h-4 w-48' />
									<Skeleton className='h-3 w-32' />
								</div>
								<Skeleton className='h-8 w-20' />
							</div>
						))}
					</CardContent>
				</Card>
			</div>
		)
	}

	if (error) {
		return (
			<Card>
				<CardContent className='py-12 text-center'>
					<Users className='w-12 h-12 text-red-400 mx-auto mb-4' />
					<h3 className='text-lg font-medium text-slate-700'>Failed to load users</h3>
					<p className='text-sm text-slate-500 mt-1'>Please try again later.</p>
				</CardContent>
			</Card>
		)
	}

	const users = data?.result?.data || []
	const meta = data?.result?.meta

	return (
		<div className='space-y-4'>
			{/* Search & Filter */}
			<div className='flex flex-col md:flex-row gap-3'>
				<form onSubmit={handleSearch} className='flex-1 flex gap-2'>
					<div className='relative flex-1'>
						<Search className='absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400' />
						<Input
							placeholder='Search by username or email...'
							value={searchInput}
							onChange={(e) => setSearchInput(e.target.value)}
							className='pl-9'
						/>
					</div>
					<Button type='submit' variant='secondary'>
						Search
					</Button>
				</form>
				<Select
					value={roleFilter}
					onValueChange={(v) => {
						setRoleFilter(v as RoleName | 'all')
						setPage(1)
					}}
				>
					<SelectTrigger className='w-44'>
						<SelectValue placeholder='Filter by role' />
					</SelectTrigger>
					<SelectContent>
						<SelectItem value='all'>All Roles</SelectItem>
						{ROLES.map((role) => (
							<SelectItem key={role.value} value={role.value}>
								{role.label}
							</SelectItem>
						))}
					</SelectContent>
				</Select>
			</div>

			{/* Users Table */}
			<Card>
				<CardHeader>
					<CardTitle className='flex items-center gap-2'>
						<UserCog className='w-5 h-5' />
						User Management
						{meta && (
							<span className='text-sm font-normal text-slate-500'>
								({meta.totalItems} users)
							</span>
						)}
					</CardTitle>
				</CardHeader>
				<CardContent className='p-0'>
					{users.length === 0 ? (
						<div className='py-12 text-center'>
							<Users className='w-12 h-12 text-slate-300 mx-auto mb-4' />
							<p className='text-slate-500'>No users found</p>
						</div>
					) : (
						<div className='divide-y'>
							{users.map((user) => (
								<div
									key={user.id}
									className='flex items-center gap-4 p-4 hover:bg-slate-50 transition-colors'
								>
									{/* Avatar */}
									<div className='w-10 h-10 rounded-full bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center text-white font-medium'>
										{user.username.slice(0, 2).toUpperCase()}
									</div>

									{/* Info */}
									<div className='flex-1 min-w-0'>
										<div className='flex items-center gap-2'>
											<span className='font-medium truncate'>{user.username}</span>
											{!user.enabled && (
												<Badge variant='destructive' className='text-xs'>
													Suspended
												</Badge>
											)}
										</div>
										<p className='text-sm text-slate-500 truncate'>{user.email}</p>
									</div>

									{/* Roles */}
									<div className='hidden md:flex items-center gap-1 flex-wrap'>
										{user.roles.map((role) => getRoleBadge(role.name))}
									</div>

									{/* Actions */}
									<DropdownMenu>
										<DropdownMenuTrigger asChild>
											<Button variant='ghost' size='icon'>
												<MoreHorizontal className='w-4 h-4' />
											</Button>
										</DropdownMenuTrigger>
										<DropdownMenuContent align='end'>
											<DropdownMenuLabel>User Actions</DropdownMenuLabel>
											<DropdownMenuSeparator />

											{/* Add Role */}
											{ROLES.filter(
												(r) => !user.roles.some((ur) => ur.name === r.value)
											).map((role) => (
												<DropdownMenuItem
													key={role.value}
													onClick={() =>
														setRoleDialog({
															open: true,
															user,
															action: 'add',
															role: role.value,
														})
													}
												>
													<Shield className='w-4 h-4 mr-2' />
													Add {role.label}
												</DropdownMenuItem>
											))}

											{/* Remove Role (except ROLE_USER) */}
											{user.roles
												.filter((r) => r.name !== 'ROLE_USER')
												.map((role) => (
													<DropdownMenuItem
														key={`remove-${role.name}`}
														onClick={() =>
															setRoleDialog({
																open: true,
																user,
																action: 'remove',
																role: role.name,
															})
														}
														className='text-red-600'
													>
														<ShieldOff className='w-4 h-4 mr-2' />
														Remove{' '}
														{ROLES.find((r) => r.value === role.name)?.label || role.name}
													</DropdownMenuItem>
												))}

											<DropdownMenuSeparator />

											{/* Suspend / Reactivate */}
											{user.enabled ? (
												<DropdownMenuItem
													onClick={() => setSuspendDialog({ open: true, user })}
													className='text-red-600'
												>
													<Ban className='w-4 h-4 mr-2' />
													Suspend Account
												</DropdownMenuItem>
											) : (
												<DropdownMenuItem
													onClick={() => setReactivateDialog({ open: true, user })}
													className='text-green-600'
												>
													<Check className='w-4 h-4 mr-2' />
													Reactivate Account
												</DropdownMenuItem>
											)}
										</DropdownMenuContent>
									</DropdownMenu>
								</div>
							))}
						</div>
					)}
				</CardContent>
			</Card>

			{/* Pagination */}
			{meta && meta.totalPages > 1 && (
				<div className='flex justify-center items-center gap-2'>
					<Button
						variant='outline'
						size='sm'
						onClick={() => setPage((p) => Math.max(1, p - 1))}
						disabled={!meta.hasPrev}
					>
						<ChevronLeft className='w-4 h-4' />
					</Button>
					<span className='text-sm text-slate-600'>
						Page {meta.page} of {meta.totalPages}
					</span>
					<Button
						variant='outline'
						size='sm'
						onClick={() => setPage((p) => p + 1)}
						disabled={!meta.hasNext}
					>
						<ChevronRight className='w-4 h-4' />
					</Button>
				</div>
			)}

			{/* Suspend Dialog */}
			<AlertDialog
				open={suspendDialog.open}
				onOpenChange={(open) => !open && setSuspendDialog({ open: false, user: null })}
			>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>Suspend User Account</AlertDialogTitle>
						<AlertDialogDescription>
							Are you sure you want to suspend{' '}
							<strong>{suspendDialog.user?.username}</strong>? They will not be able
							to log in until reactivated.
						</AlertDialogDescription>
					</AlertDialogHeader>
					<div className='py-2'>
						<Textarea
							placeholder='Reason for suspension (optional)'
							value={suspendReason}
							onChange={(e) => setSuspendReason(e.target.value)}
							rows={3}
						/>
					</div>
					<AlertDialogFooter>
						<AlertDialogCancel>Cancel</AlertDialogCancel>
						<AlertDialogAction
							onClick={handleSuspend}
							className='bg-red-600 hover:bg-red-700'
							disabled={suspendUserMutation.isPending}
						>
							{suspendUserMutation.isPending && (
								<Loader2 className='w-4 h-4 mr-2 animate-spin' />
							)}
							Suspend
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>

			{/* Reactivate Dialog */}
			<AlertDialog
				open={reactivateDialog.open}
				onOpenChange={(open) => !open && setReactivateDialog({ open: false, user: null })}
			>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>Reactivate User Account</AlertDialogTitle>
						<AlertDialogDescription>
							Reactivate <strong>{reactivateDialog.user?.username}</strong>? They
							will be able to log in again.
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Cancel</AlertDialogCancel>
						<AlertDialogAction
							onClick={handleReactivate}
							className='bg-green-600 hover:bg-green-700'
							disabled={reactivateUserMutation.isPending}
						>
							{reactivateUserMutation.isPending && (
								<Loader2 className='w-4 h-4 mr-2 animate-spin' />
							)}
							Reactivate
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>

			{/* Role Dialog */}
			<AlertDialog
				open={roleDialog.open}
				onOpenChange={(open) =>
					!open && setRoleDialog({ open: false, user: null, action: 'add', role: null })
				}
			>
				<AlertDialogContent>
					<AlertDialogHeader>
						<AlertDialogTitle>
							{roleDialog.action === 'add' ? 'Add Role' : 'Remove Role'}
						</AlertDialogTitle>
						<AlertDialogDescription>
							{roleDialog.action === 'add' ? 'Add' : 'Remove'} the{' '}
							<strong>
								{ROLES.find((r) => r.value === roleDialog.role)?.label ||
									roleDialog.role}
							</strong>{' '}
							role {roleDialog.action === 'add' ? 'to' : 'from'}{' '}
							<strong>{roleDialog.user?.username}</strong>?
						</AlertDialogDescription>
					</AlertDialogHeader>
					<AlertDialogFooter>
						<AlertDialogCancel>Cancel</AlertDialogCancel>
						<AlertDialogAction
							onClick={handleRoleAction}
							disabled={assignRole.isPending || removeRoleMutation.isPending}
						>
							{(assignRole.isPending || removeRoleMutation.isPending) && (
								<Loader2 className='w-4 h-4 mr-2 animate-spin' />
							)}
							{roleDialog.action === 'add' ? 'Add Role' : 'Remove Role'}
						</AlertDialogAction>
					</AlertDialogFooter>
				</AlertDialogContent>
			</AlertDialog>
		</div>
	)
}
