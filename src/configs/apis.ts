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
	seller: {
		register: '/seller/register',
		listings: '/seller/listings',
		listing: (id: string) => `/seller/listings/${id}`,
		orders: '/seller/orders',
		order: (id: string) => `/seller/orders/${id}`,
	},
}
