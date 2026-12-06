// Auth.js (v5) settings that are safe to share with proxy.ts: no database,
// no password hashing here. The providers and DB logic are added in auth.ts.
import type { NextAuthConfig } from "next-auth";

export default {
  providers: [], // real providers are added in auth.ts
  // JWT sessions: the session lives in a signed cookie (no session table needed)
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 7 }, // 7 days
  pages: { signIn: "/login" },
  callbacks: {
    // Copy id and role from the token into the session object the app reads
    session({ session, token }) {
      if (token.id) session.user.id = token.id;
      if (token.role) session.user.role = token.role;
      return session;
    },
  },
} satisfies NextAuthConfig;
