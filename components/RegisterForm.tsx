"use client";
import Link from "next/link";
import { useActionState } from "react";
import { registerAction } from "@/app/actions/auth";
import { idleState } from "@/lib/actionState";
import FormField from "@/components/FormField";
import SubmitButton from "@/components/SubmitButton";
import RecaptchaField from "@/components/RecaptchaField";
import { cardClass, inputClass } from "@/components/formStyles";

export default function RegisterForm({ callbackUrl }: { callbackUrl: string }) {
  const [state, formAction] = useActionState(registerAction, idleState);
  const errors = state.errors ?? {};
  const field = (name: string, label: string, type: string, auto: string, defaultValue?: string) => (
    <FormField label={label} htmlFor={name} error={errors[name]}>
      <input id={name} name={name} type={type} autoComplete={auto} defaultValue={defaultValue}
        aria-invalid={Boolean(errors[name])} aria-describedby={errors[name] ? `${name}-error` : undefined} className={inputClass(Boolean(errors[name]))} />
    </FormField>
  );
  return (
    <form action={formAction} noValidate className={cardClass}>
      <input type="hidden" name="callbackUrl" value={callbackUrl} />
      {field("name", "Full name", "text", "name", state.values?.name ?? "")}
      {field("email", "Email", "email", "email", state.values?.email ?? "")}
      <div className="grid gap-5 sm:grid-cols-2">
        {field("password", "Password", "password", "new-password")}
        {field("confirmPassword", "Confirm password", "password", "new-password")}
      </div>
      <p className="text-xs leading-5 text-[#7A5C66]">At least 8 characters, with an uppercase letter, a lowercase letter and a number.</p>
      {state.message && !state.errors && <p role="alert" className="text-sm font-semibold text-[#A63D56]">{state.message}</p>}
      <RecaptchaField resetKey={state} />
      <SubmitButton pendingText="Creating account…">Create account</SubmitButton>
      <p className="text-sm text-[#7A5C66]">
        Already have an account?{" "}
        <Link href={`/login?callbackUrl=${encodeURIComponent(callbackUrl)}`} className="font-semibold text-[#A63D56] underline-offset-4 hover:underline">
          Log in
        </Link>
      </p>
    </form>
  );
}
