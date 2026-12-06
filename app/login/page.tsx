import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import LoginForm from "@/components/LoginForm";
import { oauthProviders } from "@/auth";
import { safeCallbackUrl } from "@/lib/safeRedirect";

export const metadata: Metadata = { title: "Log in", description: "Log in to Sakura no Ma to reserve tables and save favourite dishes." };

const notices: Record<string, string> = {
  oauth_conflict: "An account with that email already uses a password. Please log in with your password.",
  CredentialsSignin: "Invalid email or password.",
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string; error?: string }> }) {
  const { callbackUrl, error } = await searchParams; // searchParams is a Promise in Next 16
  return (
    <div className="min-h-[70vh]">
      <PageHero eyebrow="お帰りなさい · Welcome back" title="Log in" subtitle="Log in to book a table and keep your favourite dishes." />
      <div className="mx-auto max-w-xl px-5 py-10 sm:px-10 sm:py-16">
        <LoginForm callbackUrl={safeCallbackUrl(callbackUrl, "")} notice={error ? notices[error] ?? "Sign in failed. Please try again." : undefined} oauth={oauthProviders} />
      </div>
    </div>
  );
}
