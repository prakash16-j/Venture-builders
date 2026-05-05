# Study Abroad Frontend Technical Assessment

A modern, responsive, and efficient web application built as a technical assessment for "HELP STUDY ABROAD".

## Tech Stack
- **Framework:** Next.js 14 (App Router)
- **UI Components:** Material-UI (MUI)
- **State Management:** Zustand
- **Authentication:** NextAuth.js
- **API:** DummyJSON (REST)
- **Icons:** MUI Icons

## Features
- **Admin Authentication:** Secure login using DummyJSON Auth API and NextAuth middleware protection.
- **User Management:** 
  - Responsive table listing users with pagination.
  - Real-time search filter.
  - Detailed single-user view.
- **Product Catalog:**
  - Grid layout for products.
  - API-side pagination and search.
  - Category filtering.
  - Product details with image preview and specifications.
- **State Management:** Decentralized state using Zustand with async actions.
- **Performance:** 
  - Client-side caching implemented in Zustand stores.
  - Responsive design for all screen sizes.
  - Optimized API calls.

## Why Zustand?
Zustand was chosen for this project for several reasons:
1. **Simplicity:** It has a much smaller footprint and less boilerplate compared to Redux.
2. **Built-in Async Actions:** Handling API calls directly inside the store is intuitive and keeps components clean.
3. **Performance:** Zustand doesn't require a Provider wrapper (though used for NextAuth), reducing re-renders by allowing components to subscribe only to specific state slices.
4. **Middleware:** Built-in persistence middleware made it easy to satisfy the "localStorage" requirement for auth.

## Caching Strategy
I implemented a time-based client-side caching strategy within the Zustand stores (`useUserStore` and `useProductStore`).
- **Mechanism:** Stores keep a `cache` object where keys are generated based on query parameters (limit, skip, query, category).
- **TTL:** Cached data is considered valid for 5 minutes.
- **Benefit:** This significantly reduces repeat API calls when navigating back and forth between lists and details, improving user experience and reducing server load.

## Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone <repo-url>
   cd study-abroad-assessment
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Variables:**
   Create a `.env.local` file (optional for local dev as defaults are handled, but recommended for production):
   ```env
   NEXTAUTH_SECRET=your_secret_here
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Login Credentials:**
   - **Username:** `emilys`
   - **Password:** `emilyspass`

## Deployment
This project is ready to be deployed on Vercel.
