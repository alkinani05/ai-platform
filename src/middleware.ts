import { withAuth } from "next-auth/middleware"
import { NextResponse } from "next/server"

export default withAuth(
  function middleware(req) {
    // Custom redirect logic if needed
    const token = req.nextauth.token
    const path = req.nextUrl.pathname

    if (path === "/" && token) {
       // Redirect logged in users to dashboard
       // TODO: Check role and redirect to /admin/dashboard or /student/dashboard
       // For now, let's just use /dashboard which we will route
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: "/login",
    },
  }
)

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/student/:path*",
    "/admin/:path*",
    "/subjects/:path*",
    "/exams/:path*",
    "/timetable/:path*",
  ]
}
