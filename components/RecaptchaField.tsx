"use client";
import { useEffect } from "react";
import Script from "next/script";

declare global { interface Window { grecaptcha?: { reset: () => void } } }

// resetKey = the form state; tokens are single-use, so reset after every submit
export default function RecaptchaField({ resetKey }: { resetKey?: unknown }) {
  const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
  useEffect(() => { try { window.grecaptcha?.reset(); } catch {} }, [resetKey]);
  if (!siteKey) return null;
  return (
    <>
      <Script src="https://www.google.com/recaptcha/api.js" strategy="lazyOnload" />
      <div className="g-recaptcha" data-sitekey={siteKey} />
    </>
  );
}