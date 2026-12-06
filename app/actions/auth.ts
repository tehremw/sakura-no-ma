"use server";
// Server Actions for register, login and logout.
import { redirect } from "next/navigation";
import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";
import { prisma } from "@/lib/prisma";
import { verifyRecaptcha } from "@/lib/recaptcha";
import { loginSchema, registerSchema } from "@/lib/validation";
import { issuesToFieldErrors } from "@/lib/validateReservation";
import { registerUser } from "@/lib/services/users";
import { homeForRole, safeCallbackUrl } from "@/lib/safeRedirect";
import { formToObject, toFormState } from "@/lib/actionErrors";
import type { FormState } from "@/lib/actionState";

// Signs in with the Credentials provider; returns an error message or null on success
async function credentialsSignIn(email: string, password: string): Promise<string | null> {
  try {
    await signIn("credentials", { email, password, redirect: false });
    return null;
  } catch (error) {
    if (error instanceof AuthError) {
      // our own error class sets code = "account_locked"
      if ((error as AuthError & { code?: string }).code === "account_locked") {
        return "Too many failed attempts. This account is locked for 15 minutes.";
      }
      return "Invalid email or password.";
    }
    throw error;
  }
}

export async function loginAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const raw = formToObject(formData);
  const values = { email: raw.email ?? "" }; // never send the password back
  const parsed = loginSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, errors: issuesToFieldErrors(parsed.error.issues), values };
  }
  if (!(await verifyRecaptcha(raw["g-recaptcha-response"]))) {
  return { ok: false, message: "Please tick “I’m not a robot”.", values };
  }

  const failure = await credentialsSignIn(parsed.data.email, parsed.data.password);
  if (failure) return { ok: false, message: failure, values };

  // Logged in. Go back to where the visitor was heading, or to their own home page.
  const user = await prisma.user.findUnique({ where: { email: parsed.data.email }, select: { role: true } });
  redirect(safeCallbackUrl(raw.callbackUrl, homeForRole(user?.role)));
}

export async function registerAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const raw = formToObject(formData);
  const values = { name: raw.name ?? "", email: raw.email ?? "" };
  const parsed = registerSchema.safeParse(raw);
  if (!parsed.success) {
    return { ok: false, errors: issuesToFieldErrors(parsed.error.issues), values };
  }
  if (!(await verifyRecaptcha(raw["g-recaptcha-response"]))) {
  return { ok: false, message: "Please tick “I’m not a robot”.", values };
  }

  try {
    await registerUser({ name: parsed.data.name, email: parsed.data.email, password: parsed.data.password });
  } catch (error) {
    return toFormState(error, values); // e.g. duplicate email
  }

  // Sign the new user in straight away
  const failure = await credentialsSignIn(parsed.data.email, parsed.data.password);
  if (failure) return { ok: false, message: failure, values };
  redirect(safeCallbackUrl(raw.callbackUrl, "/dashboard"));
}

// Ends the session (clears the cookie) and goes to the home page
export async function logoutAction() {
  await signOut({ redirectTo: "/" });
}

// OAuth buttons (only rendered when the provider is configured)
export async function oauthSignInAction(provider: "github" | "google", callbackUrl: string) {
  await signIn(provider, { redirectTo: safeCallbackUrl(callbackUrl, "/dashboard") });
}
