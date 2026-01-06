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
		introspect: '/auth/introspect',
	},
	user: {
		me: '/me',
		changePassword: '/users/me/password', // Vision: POST /api/v1/auth/change-password (authenticated)
	},
	cart: {
		get: '/v1/cart',
		addItem: '/v1/cart/items',
		updateItem: (listingId: number) => `/v1/cart/items/${listingId}`,
		removeItem: (listingId: number) => `/v1/cart/items/${listingId}`,
		applyVoucher: '/v1/cart/voucher',
		removeVoucher: '/v1/cart/voucher',
	},
	category: {
		getCategories: '/categories',
	},
	author: {
		list: '/author',
		get: (id: string) => `/author/${id}`,
		byName: (name: string) => `/author/name/${name}`,
		byNationality: (nationality: string) => `/author/national/${nationality}`,
	},
	book: {
		getBooks: '/books',
		getById: (id: string) => `/listings/${id}`,
		reviews: {
			list: (bookId: string) => `/books/${bookId}/reviews`,
			create: (bookId: string) => `/books/${bookId}/reviews`,
			update: (bookId: string, reviewId: string) =>
				`/books/${bookId}/reviews/${reviewId}`,
			delete: (bookId: string, reviewId: string) =>
				`/books/${bookId}/reviews/${reviewId}`,
			helpful: (bookId: string, reviewId: string) =>
				`/books/${bookId}/reviews/${reviewId}/helpful`,
		},
	},
	// Public listings endpoints (for browsing/discovery)
	listings: {
		list: '/listings', // GET with filters: sortBy, status, page, size
		get: (id: string) => `/listings/${id}`,
	},
	wishlist: {
		// Simple wishlist (add/remove listing directly)
		list: '/v1/wishlists',
		add: (listingId: number) => `/v1/wishlists/${listingId}`,
		remove: (listingId: number) => `/v1/wishlists/${listingId}`,
		check: (listingId: number) => `/v1/wishlists/check/${listingId}`,
		count: '/v1/wishlists/wishlist-count',
		// Legacy collection-based (deprecated)
		getWishlist: '/wishlist',
		createCollection: '/wishlist/collections',
		clearAllCollections: '/wishlist/collections/all',
		deleteCollection: (id: number) => `/wishlist/collections/${id}`,
		getCollectionOfWishlist: (id: number) => `/wishlist/collections/${id}`,
		deleteBookOfCollection: (collectionId: number, bookId: number) =>
			`/wishlist/collections/${collectionId}/books/${bookId}`,
	},
	seller: {
		register: '/seller/register',
		listings: '/seller/listings',
		listing: (id: number) => `/seller/listings/${id}`,
		bulkUpload: '/seller/listings/bulk-upload',
		orders: '/seller/orders',
		order: (id: number) => `/seller/orders/${id}`,
		pro: {
			apply: '/seller/pro/apply',
			status: '/seller/pro/status',
		},
		promotions: {
			list: '/seller/promotions',
			create: '/seller/promotions',
			get: (id: number) => `/seller/promotions/${id}`,
			update: (id: number) => `/seller/promotions/${id}`,
			delete: (id: number) => `/seller/promotions/${id}`,
		},
		analytics: {
			stats: (sellerId: number) => `/seller/${sellerId}/stats`,
			topProducts: (sellerId: number) => `/seller/${sellerId}/top-products`,
			trafficSources: (sellerId: number) =>
				`/seller/${sellerId}/traffic-sources`,
			conversionFunnel: (sellerId: number) =>
				`/seller/${sellerId}/conversion-funnel`,
			customerInsights: (sellerId: number) =>
				`/seller/${sellerId}/customer-insights`,
			revenueTrend: (sellerId: number) => `/seller/${sellerId}/revenue-trend`,
		},
		profile: {
			info: (sellerSlug: string) => `/seller/${sellerSlug}/profile`,
			listings: (sellerSlug: string) =>
				`/seller/${sellerSlug}/profile/listings`,
			reviews: (sellerSlug: string) => `/seller/${sellerSlug}/profile/reviews`,
		},
	},
	checkout: {
		createSession: '/v1/checkout/session',
		getSession: (sessionId: string) => `/v1/checkout/${sessionId}`,
		applyVoucher: (sessionId: string) => `/v1/checkout/${sessionId}/voucher`,
		removeVoucher: (sessionId: string) => `/v1/checkout/${sessionId}/voucher`,
		updateSession: (sessionId: string) => `/v1/checkout/${sessionId}`,
		complete: (sessionId: string) => `/v1/checkout/${sessionId}/complete`,
	},
	orders: {
		get: (orderId: string) => `/v1/orders/${orderId}`,
		list: '/v1/orders',
		myOrders: '/v1/users/me/orders',
		cancel: (orderId: string) => `/v1/orders/${orderId}/cancel`,
	},
	payments: {
		confirm: '/v1/payments/confirm',
	},
	shippingAddresses: {
		list: '/v1/shipping-addresses',
		default: '/v1/shipping-addresses/default',
		get: (id: number) => `/v1/shipping-addresses/${id}`,
		create: '/v1/shipping-addresses',
		update: (id: number) => `/v1/shipping-addresses/${id}`,
		delete: (id: number) => `/v1/shipping-addresses/${id}`,
		setDefault: (id: number) => `/v1/shipping-addresses/${id}/default`,
	},
	admin: {
		stats: '/admin/stats',
		proApplications: {
			list: '/admin/pro-applications',
			approve: (id: number) => `/admin/pro-applications/${id}/approve`,
			reject: (id: number) => `/admin/pro-applications/${id}/reject`,
		},
	},
}
