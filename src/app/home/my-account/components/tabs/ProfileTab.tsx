'use client'

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent } from '@/components/ui/card'
import { Edit3, User, Mail, Phone } from 'lucide-react'

const ProfileTab = () => {
	return (
		<section className='relative flex flex-col gap-6 md:gap-8 p-4 md:p-6'>
			{/* Header */}
			<div className='flex flex-col gap-3 items-center md:items-start'>
				<div className='flex items-center gap-3'>
					<div className='p-2 bg-neutral-100 rounded-lg'>
						<User className='w-5 h-5 text-neutral-700' />
					</div>
					<h1 className='text-2xl font-bold text-neutral-800 tracking-tight'>
						Profile Information
					</h1>
				</div>
				<p className='text-neutral-600 text-sm text-center md:text-left'>
					Manage your personal information and account settings
				</p>
				<div className='w-full h-px bg-gradient-to-r from-transparent via-neutral-200 to-transparent'></div>
			</div>

			{/* Profile Section */}
			<div className='flex flex-col items-center justify-center gap-4 md:gap-6 py-4'>
				<div className='relative group'>
					<Avatar className='w-24 h-24 md:w-36 md:h-36 rounded-full shadow-lg border-4 border-white ring-2 ring-neutral-100 transition-all duration-300 group-hover:ring-neutral-300'>
						<AvatarImage
							src='https://github.com/shadcn.png'
							className='rounded-full object-cover'
							alt='Profile picture'
						/>
						<AvatarFallback className='text-2xl font-semibold bg-gradient-to-br from-neutral-100 to-neutral-200'>
							JD
						</AvatarFallback>
					</Avatar>

					<Button
						size='icon'
						className='absolute bottom-2 right-2 rounded-full w-8 h-8 md:w-10 md:h-10
						bg-neutral-800 hover:bg-neutral-700 text-white shadow-lg
						transition-all duration-300 hover:scale-105 border-2 border-white'
					>
						<Edit3 className='w-4 h-4' />
					</Button>
				</div>

				<div className='flex flex-col items-center justify-center text-center space-y-1'>
					<h1 className='text-xl md:text-2xl font-semibold text-neutral-800 tracking-tight'>
						John Doe
					</h1>
					<p className='text-neutral-500 text-sm flex items-center gap-1'>
						<Mail className='w-3 h-3' />
						johndoe01@gmail.com
					</p>
				</div>
			</div>

			{/* Form Section */}
			<Card className='border border-neutral-200 shadow-sm hover:shadow-md transition-shadow duration-300'>
				<CardContent className='p-6 md:p-8'>
					<div className='grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6'>
						{/* Full Name */}
						<div className='flex flex-col gap-3'>
							<Label className='text-neutral-700 font-medium flex items-center gap-2'>
								<User className='w-4 h-4' />
								Full Name
							</Label>
							<Input
								placeholder='Enter your full name'
								className='bg-white border-neutral-300 focus-visible:ring-neutral-400 
								transition-colors duration-200 h-11 rounded-lg max-w-full md:max-w-md'
								defaultValue='John Doe'
							/>
						</div>

						{/* Email */}
						<div className='flex flex-col gap-3'>
							<Label className='text-neutral-700 font-medium flex items-center gap-2'>
								<Mail className='w-4 h-4' />
								Email
							</Label>
							<Input
								type='email'
								placeholder='your@email.com'
								className='bg-white border-neutral-300 focus-visible:ring-neutral-400 
								transition-colors duration-200 h-11 rounded-lg max-w-full md:max-w-md'
								defaultValue='johndoe01@gmail.com'
							/>
						</div>

						{/* Phone Number */}
						<div className='flex flex-col gap-3 md:col-span-2'>
							<Label className='text-neutral-700 font-medium flex items-center gap-2'>
								<Phone className='w-4 h-4' />
								Phone Number
							</Label>
							<Input
								placeholder='0393873630'
								className='bg-white border-neutral-300 focus-visible:ring-neutral-400 
								transition-colors duration-200 h-11 rounded-lg max-w-full md:max-w-md'
							/>
						</div>
					</div>

					{/* Action Buttons */}
					<div className='flex flex-col sm:flex-row gap-3 pt-6 mt-4 border-t border-neutral-100'>
						<Button
							className='bg-neutral-800 hover:bg-neutral-700 
							text-white font-medium rounded-lg shadow-md transition-all duration-300 
							hover:shadow-lg px-6 py-2.5'
						>
							Save Changes
						</Button>
						<Button
							variant='outline'
							className='border-neutral-300 text-neutral-700 font-medium 
							rounded-lg hover:bg-neutral-50 transition-all duration-200 px-6 py-2.5'
						>
							Cancel
						</Button>
					</div>
				</CardContent>
			</Card>

			{/* Additional Info */}
			<div className='text-center text-sm text-neutral-500 pt-4'>
				Last updated: September 15, 2024
			</div>
		</section>
	)
}

export default ProfileTab
