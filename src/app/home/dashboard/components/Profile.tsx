import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import routes from '@/configs/routes'
import { useSignOut } from '@/hooks'
import { useRouter } from 'next/navigation'

const Profile = () => {
	const { mutate } = useSignOut()
	const router = useRouter()

	function handleSignOut() {
		const accessToken = localStorage.getItem('accessToken')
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

	return (
		<DropdownMenu modal={false}>
			<DropdownMenuTrigger className='select-none border-none'>
				<Avatar>
					<AvatarImage src='https://github.com/shadcn.png' />
					<AvatarFallback>CN</AvatarFallback>
				</Avatar>
			</DropdownMenuTrigger>
			<DropdownMenuContent className='mr-5'>
				<DropdownMenuLabel>My Account</DropdownMenuLabel>
				<DropdownMenuSeparator />
				<DropdownMenuItem>Profile</DropdownMenuItem>
				<DropdownMenuItem>Billing</DropdownMenuItem>
				<DropdownMenuItem>Team</DropdownMenuItem>
				<DropdownMenuItem>Subscription</DropdownMenuItem>
				<DropdownMenuSeparator />
				<DropdownMenuItem onClick={handleSignOut}>Log out</DropdownMenuItem>
			</DropdownMenuContent>
		</DropdownMenu>
	)
}

export default Profile
