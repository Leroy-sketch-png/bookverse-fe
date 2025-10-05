export const apiEndpoints = {
	auth: {
		signIn: '/auth/login',
		signUp: '/auth/register',
		google: '/auth/google',
		verifyOtp: '/auth/verify-otp',
		sendOtp: '/auth/send-otp',
		refreshToken: '/auth/refresh',
		logOut: '/auth/logout',
		changePassword: '/auth/change-forgot-password',
	},
	user: {
		me: '/me',
	},
	book: {
		getBooks: '/books',
	},
}
