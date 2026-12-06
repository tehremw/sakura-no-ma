// Zod schemas for everything except reservations (those are in validateReservation.ts).
// These run on the server for every Route Handler and Server Action.
import { z } from "zod";
import { categories } from "@/data/menu";
import { isAllowedImageUrl } from "@/lib/imageHosts";

const text = z.preprocess((value) => (value == null ? "" : String(value)), z.string());

// ---------- Auth ----------
export const emailField = text
  .transform((v) => v.trim().toLowerCase()) // normalise: trim + lowercase
  .refine((v) => v !== "", "Please enter your email address.")
  .refine((v) => v === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Enter a valid email address, like name@example.com.");

export const loginSchema = z.object({
  email: emailField,
  password: text.refine((v) => v !== "", "Please enter your password."),
});

export const registerSchema = z
  .object({
    name: text
      .transform((v) => v.trim())
      .refine((v) => v !== "", "Please enter your name.")
      .refine((v) => v === "" || v.length >= 2, "Your name needs at least 2 characters.")
      .refine((v) => v.length <= 80, "Your name can be at most 80 characters."),
    email: emailField,
    password: text
      .refine((v) => v !== "", "Please choose a password.")
      .refine((v) => v === "" || v.length >= 8, "Password must be at least 8 characters.")
      .refine((v) => v.length <= 72, "Password can be at most 72 characters.") // bcrypt limit
      .refine(
        (v) => v.length < 8 || (/[a-z]/.test(v) && /[A-Z]/.test(v) && /\d/.test(v)),
        "Use at least one uppercase letter, one lowercase letter and one number."
      ),
    confirmPassword: text.refine((v) => v !== "", "Please confirm your password."),
  })
  .refine((data) => data.confirmPassword === "" || data.password === data.confirmPassword, {
    message: "Passwords do not match.",
    path: ["confirmPassword"],
  });

// ---------- Menu ----------
const categoryNames = categories as [string, ...string[]];

const boolField = z.preprocess((v) => v === true || v === "true" || v === "on", z.boolean());

// "Salmon, Rice, Wasabi" (form) or ["Salmon", "Rice"] (JSON) -> string[]
const ingredientsField = z.preprocess(
  (v) => (typeof v === "string" ? v.split(/[,\n]/) : v),
  z
    .array(z.string().trim().min(1).max(60))
    .min(1, "Add at least one ingredient.")
    .max(20, "At most 20 ingredients.")
);

export const menuItemBaseSchema = z.object({
  name: text.transform((v) => v.trim()).refine((v) => v.length >= 2 && v.length <= 80, "Name must be 2 to 80 characters."),
  japaneseName: text.transform((v) => v.trim()).refine((v) => v.length >= 1 && v.length <= 80, "Japanese name must be 1 to 80 characters."),
  slug: text
    .transform((v) => v.trim().toLowerCase())
    .refine((v) => v === "" || /^[a-z0-9]+(-[a-z0-9]+)*$/.test(v), "Slug can only use lowercase letters, numbers and dashes."),
  category: z.enum(categoryNames, { message: "Choose one of the existing categories." }),
  description: text.transform((v) => v.trim()).refine((v) => v.length >= 10 && v.length <= 400, "Description must be 10 to 400 characters."),
  price: text
    .transform((v) => Number(v))
    .refine((n) => Number.isInteger(n) && n >= 1 && n <= 100000, "Price must be a whole number from 1 to 100000."),
  image: text
    .transform((v) => v.trim())
    .refine(isAllowedImageUrl, "Image must be an https URL from an allowed image host."),
  ingredients: ingredientsField,
  isVegetarian: boolField,
  isPopular: boolField,
});

export type MenuItemInput = z.output<typeof menuItemBaseSchema>;

// PATCH: every field optional
export const menuItemPatchSchema = menuItemBaseSchema.partial();

// ---------- Tables ----------
export const tableSchema = z.object({
  label: text.transform((v) => v.trim()).refine((v) => v.length >= 1 && v.length <= 10, "Label must be 1 to 10 characters."),
  capacity: text.transform((v) => Number(v)).refine((n) => Number.isInteger(n) && n >= 1 && n <= 20, "Capacity must be a whole number from 1 to 20."),
  isActive: boolField,
});
export const tablePatchSchema = tableSchema.partial();

// ---------- Misc ----------
export const reservationStatusSchema = z.enum(["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED"], {
  message: "Status must be PENDING, CONFIRMED, CANCELLED or COMPLETED.",
});
export const roleSchema = z.enum(["USER", "ADMIN", "STAFF"], { message: "Role must be USER, ADMIN or STAFF." });

export const pageQuerySchema = z.object({
  q: z.string().trim().max(80).optional(),
  category: z.string().trim().max(60).optional(),
  sort: z.enum(["default", "price-asc", "price-desc", "name"]).optional(),
  page: z.coerce.number().int().min(1).max(10000).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(12),
});
