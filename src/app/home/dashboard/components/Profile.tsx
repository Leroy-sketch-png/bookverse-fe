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
			<DropdownMenuTrigger className='select-none border-none'>
				<div className='flex relative items-center md:gap-3 gap-2'>
					<Avatar>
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

					<h2>{user?.profile?.displayName || user?.username}</h2>
				</div>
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
