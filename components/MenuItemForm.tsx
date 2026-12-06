"use client";
// Admin form to add or edit a dish (the same form for both).
import { useActionState, useRef, useState } from "react";
import { categories } from "@/data/menu";
import { idleState, type FormState } from "@/lib/actionState";
import FormField from "@/components/FormField";
import SubmitButton from "@/components/SubmitButton";
import { cardClass, inputClass, smallButtonClass } from "@/components/formStyles";

interface Props {
  action: (prev: FormState, formData: FormData) => Promise<FormState>;
  initial?: { id: string; slug: string; name: string; japaneseName: string; category: string; description: string; price: number; image: string; ingredients: string[]; isVegetarian: boolean; isPopular: boolean };
  submitLabel: string;
  uploadEnabled?: boolean;
}

export default function MenuItemForm({ action, initial, submitLabel, uploadEnabled = false }: Props) {
  const [state, formAction] = useActionState(action, idleState);
  const imageRef = useRef<HTMLInputElement>(null);
  const [uploadMsg, setUploadMsg] = useState("");

  // Cloudinary upload: ask our server for a signature, then send the file straight to Cloudinary
  async function upload(file: File) {
    setUploadMsg("Uploading…");
    try {
      const sign = await fetch("/api/upload", { method: "POST" });
      if (!sign.ok) { setUploadMsg((await sign.json()).error ?? "Upload is not available."); return; }
      const { cloudName, apiKey, timestamp, folder, signature } = await sign.json();
      const body = new FormData();
      body.append("file", file); body.append("api_key", apiKey); body.append("timestamp", String(timestamp)); body.append("folder", folder); body.append("signature", signature);
      const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, { method: "POST", body });
      const data = await res.json();
      if (!res.ok || !data.secure_url) { setUploadMsg("Upload failed. Please try another image."); return; }
      if (imageRef.current) imageRef.current.value = data.secure_url; // fills the Image URL field
      setUploadMsg("Image uploaded.");
    } catch {
      setUploadMsg("Upload failed. Please try again.");
    }
  }
  const errors = state.errors ?? {};
  const val = (key: string, fallback: string) => state.values?.[key] ?? fallback;
  const text = (name: string, label: string, fallback: string, type = "text") => (
    <FormField label={label} htmlFor={name} error={errors[name]}>
      <input id={name} name={name} ref={name === "image" ? imageRef : undefined} type={type} defaultValue={val(name, fallback)} aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `${name}-error` : undefined} className={inputClass(Boolean(errors[name]))} />
    </FormField>
  );
  const checked = (name: "isVegetarian" | "isPopular", fallback: boolean) =>
    state.values ? state.values[name] === "on" || state.values[name] === "true" : fallback;
  return (
    <form action={formAction} noValidate className={cardClass}>
      {initial && <input type="hidden" name="id" value={initial.id} />}
      <div className="grid gap-5 sm:grid-cols-2">
        {text("name", "Dish name", initial?.name ?? "")}
        {text("japaneseName", "Japanese name", initial?.japaneseName ?? "")}
      </div>
      <div className="grid gap-5 sm:grid-cols-3">
        <FormField label="Category" htmlFor="category" error={errors.category}>
          <select id="category" name="category" defaultValue={val("category", initial?.category ?? categories[0])} className={inputClass(Boolean(errors.category))}>
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
        </FormField>
        {text("price", "Price (Rs.)", String(initial?.price ?? ""), "number")}
        {text("slug", "URL slug (optional)", initial?.slug ?? "")}
      </div>
      <FormField label="Description" htmlFor="description" error={errors.description}>
        <textarea id="description" name="description" rows={3} defaultValue={val("description", initial?.description ?? "")} className={inputClass(Boolean(errors.description))} />
      </FormField>
      {text("image", "Image URL (https, allowed hosts only)", initial?.image ?? "", "url")}
      {uploadEnabled && (
        <div className="flex flex-wrap items-center gap-3">
          <label className={`${smallButtonClass} cursor-pointer`}>
            Upload an image
            <input type="file" accept="image/*" className="sr-only" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
          </label>
          {uploadMsg && <span role="status" className="text-xs text-[#7A5C66]">{uploadMsg}</span>}
        </div>
      )}
      <FormField label="Ingredients (comma separated)" htmlFor="ingredients" error={errors.ingredients}>
        <textarea id="ingredients" name="ingredients" rows={2} defaultValue={val("ingredients", initial?.ingredients.join(", ") ?? "")} className={inputClass(Boolean(errors.ingredients))} />
      </FormField>
      <div className="flex flex-wrap gap-6 text-sm text-[#36242B]">
        <label className="inline-flex items-center gap-2"><input type="checkbox" name="isVegetarian" defaultChecked={checked("isVegetarian", initial?.isVegetarian ?? false)} className="h-4 w-4 accent-[#E86F8A]" /> Vegetarian</label>
        <label className="inline-flex items-center gap-2"><input type="checkbox" name="isPopular" defaultChecked={checked("isPopular", initial?.isPopular ?? false)} className="h-4 w-4 accent-[#E86F8A]" /> Popular (shown on home page)</label>
      </div>
      {state.message && (
        <p role={state.ok ? "status" : "alert"} className={`text-sm font-semibold ${state.ok ? "text-[#42684D]" : "text-[#A63D56]"}`}>{state.message}</p>
      )}
      <SubmitButton pendingText="Saving…">{submitLabel}</SubmitButton>
    </form>
  );
}
