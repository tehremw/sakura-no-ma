"use client";
import Link from "next/link";
import { useActionState } from "react";
import { loginAction, oauthSignInAction } from "@/app/actions/auth";
import { idleState } from "@/lib/actionState";
import FormField from "@/components/FormField";
import SubmitButton from "@/components/SubmitButton";
import RecaptchaField from "@/components/RecaptchaField";
import { cardClass, inputClass, smallButtonClass } from "@/components/formStyles";

interface Props {
  callbackUrl: string;
  notice?: string;
  oauth: { github: boolean; google: boolean };
}

export default function LoginForm({ callbackUrl, notice, oauth }: Props) {
  const [state, formAction] = useActionState(loginAction, idleState);
  const errors = state.errors ?? {};
  return (
    <div className={cardClass}>
      <form action={formAction} noValidate className="space-y-5">
        <input type="hidden" name="callbackUrl" value={callbackUrl} />
        {notice && <p role="alert" className="rounded-2xl bg-[#FCEEF1] px-4 py-3 text-sm text-[#A63D56]">{notice}</p>}
        <FormField label="Email" htmlFor="email" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" defaultValue={state.values?.email ?? ""}
            aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} className={inputClass(Boolean(errors.email))} />
        </FormField>
        <FormField label="Password" htmlFor="password" error={errors.password}>
          <input id="password" name="password" type="password" autoComplete="current-password"
            aria-invalid={Boolean(errors.password)} aria-describedby={errors.password ? "password-error" : undefined} className={inputClass(Boolean(errors.password))} />
        </FormField>
        {state.message && <p role="alert" className="text-sm font-semibold text-[#A63D56]">{state.message}</p>}
        <RecaptchaField resetKey={state} />
        <SubmitButton pendingText="Logging in…">Log in</SubmitButton>
      </form>

      {(oauth.github || oauth.google) && (
        <div className="space-y-3 border-t border-[#F3D5DC] pt-5">
          <p className="eyebrow">Or continue with</p>
          <div className="flex flex-wrap gap-3">
            {oauth.github && (
              <form action={oauthSignInAction.bind(null, "github", callbackUrl)}>
                <button type="submit" className={smallButtonClass}>GitHub</button>
              </form>
            )}
            {oauth.google && (
              <form action={oauthSignInAction.bind(null, "google", callbackUrl)}>
                <button type="submit" className={smallButtonClass}>Google</button>
              </form>
            )}
          </div>
        </div>
      )}

      <p className="text-sm text-[#7A5C66]">
        New here?{" "}
        <Link href={`/register?callbackUrl=${encodeURIComponent(callbackUrl)}`} className="font-semibold text-[#A63D56] underline-offset-4 hover:underline">
          Create an account
        </Link>
      </p>
    </div>
  );
}
