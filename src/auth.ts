import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { z } from "zod"

// Ideally connect to DB to check credentials
// For MVP, hardcoded Admin
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        // Hardcoded admin for demo
        if (credentials.email === "admin@visionai.com" && credentials.password === "admin123") {
            return {
                id: "1",
                name: "Admin User",
                email: "admin@visionai.com",
                role: "admin"
            }
        }
        return null
      },
    }),
  ],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.role = (user as any).role
      }
      return token
    },
    session({ session, token }) {
      (session.user as any).role = token.role
      return session
    },
  },
  pages: {
    signIn: '/login', // Custom login page
  }
})
