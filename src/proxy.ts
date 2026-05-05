import { withAuth } from "next-auth/middleware";

// Next.js 16 Proxy Convention
export default withAuth(function middleware(req) {
  // Use default behavior
});

export const config = { 
  matcher: ["/dashboard/:path*", "/users/:path*", "/products/:path*"] 
};
