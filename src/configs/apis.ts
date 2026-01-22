export const apiEndpoints = {
	// Public endpoints (no auth required)
	public: {
		stats: '/public/stats',
	},
	// AI-powered features
	ai: {
		recommendations: '/ai/recommendations',
		searchParse: '/ai/search/parse',
		reviewSummary: (bookId: number) => `/ai/reviews/summary/${bookId}`,
		moods: '/ai/moods',
		discover: '/ai/moods/discover',
		discoverQuick: (mood: string, limit?: number) => `/ai/moods/${mood}/books?limit=${limit ?? 10}`,
	},
	auth: {
		signIn: '/auth/login',
		signUp: '/auth/register',
		google: '/auth/google',
		verifyOtp: '/auth/verify-otp',
		sendOtp: '/auth/send-otp',
		forgotPassword: '/auth/forgot-password',  // Step 1: Request forgot password OTP
		resetPassword: '/auth/change-forgot-password',  // Step 2: Verify OTP + set new password
		refreshToken: '/auth/refresh',
		logOut: '/auth/logout',
		introspect: '/auth/introspect',
	},
	user: {
		me: '/me',
		updateProfile: '/me', // PUT
		updateAvatar: '/me/avatar', // PATCH with multipart/form-data
		changePassword: '/users/me/password', // Vision: POST /api/v1/auth/change-password (authenticated)
	},
	cart: {
		get: '/cart',
		addItem: '/cart/items',
		updateItem: (listingId: number) => `/cart/items/${listingId}`,
		removeItem: (listingId: number) => `/cart/items/${listingId}`,
		applyVoucher: '/cart/voucher',
		removeVoucher: '/cart/voucher',
	},
	voucher: {
		available: '/vouchers/available',
		getByCode: (code: string) => `/vouchers/${code}`,
	},
	category: {
		getCategories: '/categories',
		getTree: '/categories/tree',
		getFeatured: '/categories/featured',
		getById: (id: number) => `/categories/${id}`,
		getSubcategories: (parentId: number) => `/categories/${parentId}/subcategories`,
	},
	author: {
		list: '/author',
		get: (id: string) => `/author/${id}`,
		byName: (name: string) => `/author/name/${name}`,
		byNationality: (nationality: string) => `/author/national/${nationality}`,
	},
	book: {
		getBooks: '/books',
		// Get book detail with ALL listings from ALL sellers (marketplace view)
		getById: (id: number) => `/books/${id}`,
		// ISBN lookup - returns enriched book data from OpenLibrary + Google Books (no DB write)
		lookupByIsbn: (isbn: string) => `/books/lookup/${isbn}`,
		// Price stats - returns min/max/avg prices from marketplace for price suggestions
		priceStats: (isbn: string) => `/books/price-stats/${isbn}`,
	},

	// ─────────────────────────────────────────────────────────────────────────
	// Reviews (Transaction-Based - Marketplace Model)
	// Reviews are on ORDER ITEMS (verified purchases), build SELLER trust.
	// ─────────────────────────────────────────────────────────────────────────
	reviews: {
		// Create review for delivered order item
		create: (orderId: number, orderItemId: number) =>
			`/orders/${orderId}/items/${orderItemId}/review`,
		// Get reviews for a listing
		listByListing: (listingId: number) => `/listings/${listingId}/reviews`,
		// Get reviews for a seller
		listBySeller: (sellerId: number) => `/sellers/${sellerId}/reviews`,
		// Get rating stats
		listingStats: (listingId: number) => `/listings/${listingId}/rating`,
		sellerStats: (sellerId: number) => `/sellers/${sellerId}/rating`,
		// Update/delete own review
		update: (reviewId: number) => `/reviews/${reviewId}`,
		delete: (reviewId: number) => `/reviews/${reviewId}`,
		// Vote helpful
		helpful: (reviewId: number) => `/reviews/${reviewId}/helpful`,
	},

	// Public listings endpoints (for browsing/discovery)
	listings: {
		list: '/listings', // GET with filters: sortBy, status, page, size
		get: (id: string) => `/listings/${id}`,
		onSale: '/listings/on-sale', // GET listings with active promotions
	},
	wishlist: {
		// Simple wishlist (add/remove listing directly)
		list: '/wishlists',
		add: (listingId: number) => `/wishlists/${listingId}`,
		remove: (listingId: number) => `/wishlists/${listingId}`,
		check: (listingId: number) => `/wishlists/check/${listingId}`,
		count: '/wishlists/wishlist-count',
	},
	seller: {
		register: '/me/upgrade-to-seller',
		createListing: '/listings/simple',  // POST multipart form data for creating listings
		listing: (id: number) => `/listings/${id}`,
		sellerListings: '/seller/listings', // GET seller's own listings
		bulkUpload: '/seller/listings/bulk-upload',
		orders: '/seller/orders',
		order: (id: number) => `/seller/orders/${id}`,
		orderStatus: (id: number) => `/seller/orders/${id}/status`,
		settings: '/seller/settings', // GET/PATCH seller settings
		pro: {
			apply: '/seller/pro-application',
			status: '/seller/pro-application',
		},
		promotions: {
			list: '/seller/promotions',
			create: '/seller/promotions',
			get: (id: number) => `/seller/promotions/${id}`,
			update: (id: number) => `/seller/promotions/${id}`,
			delete: (id: number) => `/seller/promotions/${id}`,
		},
		analytics: {
			stats: '/seller/dashboard/stats',
			topProducts: '/seller/analytics/products',
			trafficSources: '/seller/analytics/traffic',
			conversionFunnel: '/seller/analytics/conversion',
			customerInsights: '/seller/analytics/customers',
			revenueTrend: '/seller/analytics/revenue',
		},
		profile: {
			info: (sellerSlug: string) => `/seller/${sellerSlug}/profile`,
			listings: (sellerSlug: string) =>
				`/seller/${sellerSlug}/profile/listings`,
			reviews: (sellerSlug: string) => `/seller/${sellerSlug}/profile/reviews`,
		},
	},
	checkout: {
		createSession: '/checkout/session',
		getSession: (sessionId: string) => `/checkout/${sessionId}`,
		applyVoucher: (sessionId: string) => `/checkout/${sessionId}/voucher`,
		removeVoucher: (sessionId: string) => `/checkout/${sessionId}/voucher`,
		updateSession: (sessionId: string) => `/checkout/${sessionId}`,
		complete: (sessionId: string) => `/checkout/${sessionId}/complete`,
	},
	orders: {
		get: (orderId: string) => `/orders/${orderId}`,
		list: '/orders',
		myOrders: '/orders', // Same as list - BE uses auth to filter
		cancel: (orderId: string) => `/orders/${orderId}/cancel`,
	},
	payments: {
		// P0 Fix: Backend is /transactions/verify, not /payments/confirm
		verify: '/transactions/verify',
	},
	shippingAddresses: {
		list: '/shipping-addresses',
		default: '/shipping-addresses/default',
		get: (id: number) => `/shipping-addresses/${id}`,
		create: '/shipping-addresses',
		update: (id: number) => `/shipping-addresses/${id}`,
		delete: (id: number) => `/shipping-addresses/${id}`,
		setDefault: (id: number) => `/shipping-addresses/${id}/default`,
	},
	shipping: {
		calculate: '/shipping/calculate',
		services: '/shipping/services',
		track: (trackingNumber: string) => `/shipping/track/${trackingNumber}`,
		provinces: '/shipping/provinces',
		districts: (provinceId: number) => `/shipping/provinces/${provinceId}/districts`,
		wards: (districtId: number) => `/shipping/districts/${districtId}/wards`,
	},
	admin: {
		stats: '/admin/stats',
		proApplications: {
			list: '/admin/pro-applications',
			approve: (id: number) => `/admin/pro-applications/${id}/approve`,
			reject: (id: number) => `/admin/pro-applications/${id}/reject`,
		},
		payouts: {
			base: '/admin/payouts',
			pending: '/admin/payouts/pending',
			approve: (id: number) => `/admin/payouts/${id}/approve`,
			reject: (id: number) => `/admin/payouts/${id}/reject`,
			pendingCount: '/admin/payouts/pending/count',
			sellerHistory: (sellerId: number) => `/admin/payouts/seller/${sellerId}`,
		},
		users: {
			list: '/admin/users',
			assignRole: (userId: number) => `/admin/users/${userId}/roles`,
			removeRole: (userId: number, roleName: string) => `/admin/users/${userId}/roles/${roleName}`,
			suspend: (userId: number) => `/admin/users/${userId}/suspend`,
			reactivate: (userId: number) => `/admin/users/${userId}/reactivate`,
		},
	},
	payouts: {
		balance: '/sellers/me/payouts/balance',
		list: '/sellers/me/payouts',
		request: '/sellers/me/payouts',
	},
	subscription: {
		status: '/seller/subscription/status',
		upgrade: '/seller/subscription/upgrade',
		cancel: '/seller/subscription/cancel',
		resume: '/seller/subscription/resume',
		billingPortal: '/seller/subscription/billing-portal',
	},
	connect: {
		status: '/seller/subscription/connect/status',
		onboard: '/seller/subscription/connect/onboard',
		refreshOnboard: '/seller/subscription/connect/refresh-onboard',
		dashboard: '/seller/subscription/connect/dashboard',
	},
	moderation: {
		summary: '/moderation/summary',
		listings: {
			list: '/moderation/listings',
			review: (flagId: number) => `/moderation/listings/${flagId}/review`,
		},
		reports: {
			list: '/moderation/reports',
			create: '/reports', // Public endpoint for users to submit reports
			my: '/reports/my', // Get user's own reports
			action: (reportId: number) => `/moderation/reports/${reportId}/action`,
		},
		disputes: {
			list: '/moderation/disputes',
			resolve: (disputeId: number) => `/moderation/disputes/${disputeId}/resolve`,
		},
	},
	// Buyer-facing dispute endpoints
	disputes: {
		create: '/disputes',
		my: '/disputes/my',
	},
	// Real-time messaging
	conversations: {
		list: '/conversations',
		create: '/conversations',
		get: (id: number) => `/conversations/${id}`,
		markRead: (id: number) => `/conversations/${id}/read`,
		unreadCount: '/conversations/unread-count',
		messages: (id: number) => `/conversations/${id}/messages`,
		sendMessage: (id: number) => `/conversations/${id}/messages`,
	},
}
