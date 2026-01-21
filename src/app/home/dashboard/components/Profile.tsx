import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import routes from '@/configs/routes'
import { useSignOut } from '@/hooks'
import { User } from '@/lib/@types'
import { storage } from '@/lib/storage'
import { useRouter } from 'next/navigation'
import { DEFAULT_AVATAR } from '@/lib/image-fallbacks'

interface ProfileProps {
	user: User | null
}

const Profile = ({ user }: ProfileProps) => {
	const { mutate } = useSignOut()
	const router = useRouter()

	function handleSignOut() {
		const accessToken = storage.getAccessToken()
		if (!accessToken) {
			router.push(routes.logIn)
			return
		}
		mutate(accessToken, {
			onSuccess: () => {
				router.push(routes.logIn)
			},
			onError: () => {
				router.push(routes.logIn)
			},
		})
	}

	const handleClick = (href: string) => {
		router.push(href)
	}

	return (
		<DropdownMenu modal={false}>
			<DropdownMenuTrigger asChild>
				<button
					type='button'
					className='flex items-center gap-2 md:gap-3 rounded-full p-1 pr-3 hover:bg-accent/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ring select-none'
				>
					<Avatar className='size-8'>
						<AvatarImage
							src={user?.profile?.avatar || DEFAULT_AVATAR}
						/>
						<AvatarFallback>
							{(user?.profile?.displayName || user?.username || 'U')
								.split(' ')
								.map(n => n[0])
								.slice(0, 2)
								.join('')
								.toUpperCase()}
						</AvatarFallback>
					</Avatar>
					<span className='text-sm font-medium max-w-[150px] truncate hidden sm:inline'>
						{user?.profile?.displayName || user?.username}
					</span>
				</button>
			</DropdownMenuTrigger>
			<DropdownMenuContent className='mr-5 w-50'>
				<DropdownMenuItem onClick={() => handleClick('/home/my-account')}>
					My Account
				</DropdownMenuItem>
				<DropdownMenuSeparator />
				<DropdownMenuItem onClick={handleSignOut}>Log out</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}

export default Profile
