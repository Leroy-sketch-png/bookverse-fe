'use client'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Edit3 } from 'lucide-react'

const ProfileTab = () => {
	return (
		<section className='relative flex flex-col gap-6 p-4'>
			<div className='flex flex-col relative md:gap-3 gap-2'>
				<h1 className='md:text-2xl text-xl font-bold text-neutral-800'>
					Profile Information
				</h1>

				<div className='w-full h-px bg-neutral-200'></div>
			</div>

			<div className='flex flex-col items-center justify-center gap-4 pt-2'>
				<div className='relative'>
					<Avatar className='w-32 h-32 rounded-full shadow-lg border border-neutral-200'>
						<AvatarImage
							src='https://github.com/shadcn.png'
							className='rounded-full object-cover'
							alt='avt'
						/>
						<AvatarFallback>CN</AvatarFallback>
					</Avatar>

					<Button
						size='icon'
						variant='secondary'
						className='absolute bottom-0 right-0 rounded-full w-9 h-9
			bg-neutral-700 hover:bg-neutral-800 text-white shadow-md'
					>
						<Edit3 className='w-4 h-4' />
					</Button>
				</div>

				<div className='flex flex-col items-center justify-center text-center'>
					<h1 className='text-xl font-semibold text-neutral-800 tracking-tight'>
						John Doe
					</h1>
					<p className='text-sm text-neutral-500'>johndoe01@gmail.com</p>
				</div>
			</div>

			<div
				className='rounded-xl bg-white p-6 border 
			border-neutral-200 flex flex-col gap-5'
			>
				<div className='flex flex-col gap-2'>
					<Label className='text-neutral-700'>Full Name</Label>
					<Input
						placeholder='Enter your full name'
						className='bg-white border-neutral-300 focus-visible:ring-neutral-400'
					/>
				</div>

				<div className='flex flex-col gap-2'>
					<Label className='text-neutral-700'>Email</Label>
					<Input
						placeholder='your@email.com'
						className='bg-white border-neutral-300 focus-visible:ring-neutral-400'
					/>
				</div>

				<div className='flex flex-col gap-2'>
					<Label className='text-neutral-700'>Phone Number</Label>
					<Input
						placeholder='0393873630'
						className='bg-white border-neutral-300 focus-visible:ring-neutral-400'
					/>
				</div>

				<Button
					className='mt-2 bg-neutral-800 hover:bg-neutral-700 
				text-white font-medium rounded-xl shadow-md w-fit cursor-pointer p-4'
				>
					Save Changes
				</Button>
			</div>
		</section>
	)
}

export default ProfileTab
