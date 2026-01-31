# Bookverse — Frontend

A modern, production-ready e-commerce frontend for an online book marketplace, built with Next.js 15 and React 19.

![Next.js](https://img.shields.io/badge/Next.js-15-black)
![React](https://img.shields.io/badge/React-19-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-cyan)

---

## 🎯 What This Is

The frontend application powering **Bookverse**, a marketplace where book lovers buy and sell pre-owned and new books. This is a complete, production-grade implementation — not a tutorial or starter template.

**Key Stats:**
- 439+ commits over 5 months of development
- 34+ routes with 53 unique screens
- Real Stripe checkout integration
- Full buyer and seller flows
- Responsive design across all devices

---

## ✨ Features

### Buyer Experience
- **Book Discovery** — Search, browse by category, author pages, curated collections
- **Book Details** — Condition transparency, seller ratings, photo galleries
- **Wishlist** — Save books for later with persistent storage
- **Shopping Cart** — Real-time stock validation, quantity management
- **Checkout** — Multi-step flow with address selection, vouchers, Stripe payment
- **Order Tracking** — Timeline view, status updates, order history
- **Reviews & Ratings** — Rate purchases, helpful votes

### Seller Dashboard
- **Analytics** — Revenue charts, sales trends, product performance
- **Inventory Management** — CRUD listings, bulk actions, photo uploads
- **Order Fulfillment** — Process orders, update shipping, handle returns
- **Payout Management** — View earnings, request withdrawals
- **Promotions** — Create discount campaigns, manage vouchers
- **PRO Seller** — Application flow, enhanced features, reduced commission

### Platform Features
- **Authentication** — Email/password + Google OAuth
- **User Profiles** — Avatar, bio, shipping addresses
- **Responsive Design** — Mobile-first, works on all screen sizes
- **Dark Mode Ready** — CSS variables for theming
- **Real-time Feedback** — Toast notifications, loading states, error handling

### Admin & Moderation
- **Admin Dashboard** — Platform stats, user management
- **Moderation Tools** — Review flagged content, handle disputes
- **PRO Applications** — Review and approve seller applications

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 15 (App Router) |
| **UI Library** | React 19 |
| **Language** | TypeScript 5 |
| **Styling** | Tailwind CSS 4 |
| **Components** | shadcn/ui (Radix UI primitives) |
| **State Management** | Zustand (persisted stores) |
| **Data Fetching** | TanStack Query (React Query) |
| **Forms** | React Hook Form + Zod validation |
| **Icons** | Lucide React |
| **Animations** | Framer Motion |
| **Charts** | Chart.js + react-chartjs-2 |
| **Payments** | Stripe.js |
| **HTTP Client** | Axios |

---

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── (auth)/             # Login, register, forgot password
│   ├── (buyer)/            # Browse, cart, checkout, orders
│   ├── (seller)/           # Seller dashboard, analytics
│   ├── (admin)/            # Admin panel
│   └── (shared)/           # Profile, settings
├── components/
│   ├── ui/                 # shadcn/ui base components
│   ├── forms/              # Form components
│   └── [feature]/          # Feature-specific components
├── services/               # API service functions
├── hooks/                  # Custom React hooks (TanStack Query)
├── store/                  # Zustand stores
├── lib/
│   ├── @types/             # TypeScript types
│   ├── utils.ts            # Utility functions
│   └── axios.ts            # Axios instance
└── configs/
    ├── apis.ts             # API endpoint definitions
    ├── routes.ts           # Route constants
    └── query-keys.ts       # TanStack Query keys
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or pnpm

### Configuration

Create `.env.local`:

```env
NEXT_PUBLIC_BASE_URL=http://localhost:8080/api
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_xxx
```

### Run

```bash
# Clone
git clone https://github.com/Leroy-sketch-png/bookverse-fe.git
cd bookverse-fe

# Install dependencies
npm install

# Run development server
npm run dev
```

Open `http://localhost:3000`

---

## 📱 Key Screens

| Route | Description |
|-------|-------------|
| `/` | Homepage with featured books, categories |
| `/books` | Browse all books with filters |
| `/books/[id]` | Book detail with seller listings |
| `/cart` | Shopping cart |
| `/checkout` | Multi-step checkout flow |
| `/orders` | Order history |
| `/seller/dashboard` | Seller analytics & overview |
| `/seller/listings` | Manage inventory |
| `/seller/orders` | Fulfill orders |
| `/admin` | Platform administration |

---

## 🎨 Design System

Built with **shadcn/ui** — a collection of re-usable components built on Radix UI primitives:

- Consistent design tokens
- Accessible by default (WCAG compliant)
- Customizable via CSS variables
- Dark mode support

---

## 👨‍💻 Development Context

This is a complete rebuild of a marketplace frontend. I architected and implemented the entire application end-to-end as part of an academic team project, taking ownership of:

- Component architecture and design system
- State management strategy (Zustand + TanStack Query)
- Type-safe API integration layer
- Complete buyer journey (browse → checkout → track)
- Full seller dashboard with real analytics
- Responsive design across all breakpoints

**Total Contribution:** 439 commits | Sep 2025 – Jan 2026

---

## 📄 Related

- **Backend Repository:** [bookverse-be](https://github.com/Leroy-sketch-png/bookverse-be)

---

## 📝 License

This project was developed for educational purposes.
