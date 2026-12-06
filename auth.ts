// Auth.js v5 (next-auth@beta) setup: Credentials login (email + password) plus
// optional GitHub / Google OAuth when their keys are present in .env.
import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import authConfig from "@/auth.config";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/validation";

// Thrown when the account is temporarily locked after too many wrong passwords
export class AccountLockedError extends CredentialsSignin {
  code = "account_locked";
}

const MAX_FAILED_LOGINS = 5;
const LOCK_MINUTES = 15;

// A real bcrypt hash of a random string. When the email does not exist we still
// run bcrypt.compare against it, so "unknown email" and "wrong password" take the
// same time (no user enumeration through timing).
const DUMMY_HASH = "$2b$12$qbr2.4AlTLI5jhcF4iSEg.oDfrUq3oacPx3v4ps.YCNlGPqb.yrX6";

// Which OAuth providers are configured (the login page shows buttons for these)
export const oauthProviders = {
  github: Boolean(process.env.AUTH_GITHUB_ID && process.env.AUTH_GITHUB_SECRET),
  google: Boolean(process.env.AUTH_GOOGLE_ID && process.env.AUTH_GOOGLE_SECRET),
};

const providers = [
  Credentials({
    credentials: { email: {}, password: {} },
    async authorize(raw) {
      // 1) validate the shape of the input
      const parsed = loginSchema.safeParse(raw);
      if (!parsed.success) return null;
      const { email, password } = parsed.data;

      // 2) find the user (we need the hash here, and only here)
      const user = await prisma.user.findUnique({
        where: { email },
        select: { id: true, name: true, email: true, role: true, passwordHash: true, lockedUntil: true },
      });

      // 3) refuse while the account is locked
      if (user?.lockedUntil && user.lockedUntil > new Date()) throw new AccountLockedError();

      // 4) compare the password with the stored bcrypt hash
      const matches = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
      if (!user || !user.passwordHash || !matches) {
        if (user) {
          // count the failure; lock the account when the limit is reached
          const updated = await prisma.user.update({
            where: { id: user.id },
            data: { failedLogins: { increment: 1 } },
            select: { failedLogins: true },
          });
          if (updated.failedLogins >= MAX_FAILED_LOGINS) {
            await prisma.user.update({
              where: { id: user.id },
              data: { failedLogins: 0, lockedUntil: new Date(Date.now() + LOCK_MINUTES * 60 * 1000) },
            });
          }
        }
        return null; // wrong email or password (same result for both)
      }

      // 5) success: reset the counters and return the user for the JWT
      await prisma.user.update({ where: { id: user.id }, data: { failedLogins: 0, lockedUntil: null } });
      return { id: user.id, name: user.name, email: user.email, role: user.role };
    },
  }),
  ...(oauthProviders.github ? [GitHub] : []),
  ...(oauthProviders.google ? [Google] : []),
];

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers,
  callbacks: {
    ...authConfig.callbacks,

    // OAuth sign-ins: create the local user on first login. We NEVER link an OAuth
    // login to an existing password account (that could let someone take over an
    // account by registering the same e-mail at the OAuth provider).
    async signIn({ user, account, profile }) {
      if (!account || account.provider === "credentials") return true;
      const email = user.email?.trim().toLowerCase();
      if (!email) return false;
      // Google tells us whether the address is verified; require it.
      if (account.provider === "google" && profile?.email_verified !== true) return false;

      const existing = await prisma.user.findUnique({ where: { email }, select: { passwordHash: true } });
      if (existing) {
        if (existing.passwordHash === null) return true;      // an OAuth-only account
        if (account.provider === "google") return true;       // Google verified the email, safe to link
      return "/login?error=oauth_conflict";                 // other providers: keep blocking
    }
      await prisma.user.create({
        data: { email, name: user.name?.trim() || email.split("@")[0], role: "USER", passwordHash: null },
      });
      return true;
    },

    // Put the database id and role into the token when someone signs in
    async jwt({ token, user }) {
      if (user?.email) {
        const dbUser = await prisma.user.findUnique({
          where: { email: user.email.trim().toLowerCase() },
          select: { id: true, role: true },
        });
        if (dbUser) {
          token.id = dbUser.id;
          token.role = dbUser.role;
        }
      }
      return token;
    },
  },
});
