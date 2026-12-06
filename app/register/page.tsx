import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import RegisterForm from "@/components/RegisterForm";
import { safeCallbackUrl } from "@/lib/safeRedirect";

export const metadata: Metadata = { title: "Register", description: "Create a Sakura no Ma account." };

export default async function RegisterPage({ searchParams }: { searchParams: Promise<{ callbackUrl?: string }> }) {
  const { callbackUrl } = await searchParams;
  return (
    <div className="min-h-[70vh]">
      <PageHero eyebrow="ようこそ · Welcome" title="Create an account" subtitle="It takes a minute, and lets you reserve tables and save favourites." />
      <div className="mx-auto max-w-xl px-5 py-10 sm:px-10 sm:py-16">
        <RegisterForm callbackUrl={safeCallbackUrl(callbackUrl, "")} />
      </div>
    </div>
  );
}
