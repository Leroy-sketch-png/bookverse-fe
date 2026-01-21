const routes = {
	logIn: '/auth/sign-in',
	signUp: '/auth/sign-up',
	home: '/',
	forgetPassword: '/auth/forgot-password',
	dashboard: '/home/dashboard',
	verifyOtp: '/auth/verify-otp',
	emailVerifiedSuccess: '/auth/verify-email/success',
	setupProfile: '/onboarding/profile/setup',
	welcome: '/onboarding/welcome',
	readingPreferences: '/onboarding/reading', // Reading personality quiz for personalization
	search: '/home/dashboard/search',
	// Categories page removed — use search with category filter instead
	categories: '/home/dashboard/search', // DEPRECATED: redirects to search
	bookDetail: (id: number | string) => `/books/${id}`,
	books: {
		detail: (id: string) => `/books/${id}`,
	},
	listings: {
		detail: (id: number | string) => `/listings/${id}`,
	},
	authors: {
		list: '/authors',
		detail: (id: number | string) => `/authors/${id}`,
	},
	seller: {
		onboarding: '/onboarding/seller',
		dashboard: '/home/dashboard/seller?tab=analytics',
		listings: '/home/dashboard/seller?tab=products',
		orders: '/home/dashboard/seller?tab=orders',
		settings: '/home/dashboard/seller?tab=settings',
		analytics: '/home/dashboard/seller/analytics',
		addListing: '/seller/listings/add',
		editListing: (id: number) => `/seller/listings/${id}/edit`,
		bulkUpload: '/seller/listings/bulk-upload',
		upgradeToPro: '/seller/upgrade-to-pro',
		promotions: '/seller/promotions',
		createPromotion: '/seller/promotions/create',
		editPromotion: (id: number) => `/seller/promotions/${id}/edit`,
		publicProfile: (slug: string) => `/seller/${slug}`,
	},
	admin: {
		dashboard: '/admin',
		proApplications: '/admin?tab=pro-applications',
	},
	moderation: {
		dashboard: '/moderation',
		listings: '/moderation?tab=listings',
		reports: '/moderation?tab=reports',
		disputes: '/moderation?tab=disputes',
	},
	messages: {
		inbox: '/home/messages',
		detail: (id: number) => `/home/messages/${id}`,
	},
}

export default routes
