"use client";
// Client Component because it keeps the form values, errors and booking in
// useState and reacts to typing (onChange) and submitting (onSubmit).

import { useState } from "react";
import type { FC } from "react";
import FormField from "@/components/FormField";
import ReservationSummary from "@/components/ReservationSummary";
import { TIME_SLOTS, MAX_GUESTS } from "@/data/reservation";
import { getTodayIso, validateReservation } from "@/lib/validateReservation";
import type { Booking, ReservationErrors, ReservationFormValues } from "@/types/reservation";

const emptyForm: ReservationFormValues = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: "2",
  specialRequests: "",
};

// Makes a reference like "SNM-7K3Q9X". Called only inside the submit handler
// (never while rendering), so it cannot cause hydration problems.
function makeReference(): string {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += letters[Math.floor(Math.random() * letters.length)];
  }
  return `SNM-${code}`;
}

// Keeps the native fields visually consistent while preserving their input types.
function inputClass(hasError: boolean): string {
  return `reservation-control min-h-12 w-full min-w-0 rounded-2xl border bg-white px-4 py-3 text-sm text-[#36242B] transition-colors focus:border-[#E86F8A] focus:outline-none focus:ring-2 focus:ring-[#E86F8A]/30 ${
    hasError ? "border-[#A63D56]" : "border-[#F3D5DC]"
  }`;
}

interface ReservationFormProps {
  children?: never;
}

const ReservationForm: FC<ReservationFormProps> = () => {
  const [values, setValues] = useState<ReservationFormValues>(emptyForm); // what is typed
  const [errors, setErrors] = useState<ReservationErrors>({}); // messages per field
  const [booking, setBooking] = useState<Booking | null>(null); // set after a valid submit

  // One handler for all fields: the input's "name" attribute tells us which value to update
  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined })); // clear that field's error
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page
    const foundErrors = validateReservation(values, getTodayIso());
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return; // show errors, do not book

    setBooking({
      reference: makeReference(),
      name: values.name.trim(),
      date: values.date,
      time: values.time,
      guests: Number(values.guests),
      specialRequests: values.specialRequests,
    });
  }

  function handleNewBooking() {
    setBooking(null);
    setValues(emptyForm);
    setErrors({});
  }

  // After a valid submit we show the summary card instead of the form
  if (booking) {
    return <ReservationSummary booking={booking} onNewBooking={handleNewBooking} />;
  }

  return (
    // noValidate turns off the browser's own pop-ups so our messages are shown
    <form
      onSubmit={handleSubmit}
      noValidate
      className="min-w-0 space-y-5 rounded-3xl border border-[#F3D5DC] bg-white p-5 sm:p-7"
    >
      <FormField label="Full name" htmlFor="name" error={errors.name}>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={handleChange}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={inputClass(Boolean(errors.name))}
        />
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Phone" htmlFor="phone" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            className={inputClass(Boolean(errors.phone))}
          />
        </FormField>
        <FormField label="Email" htmlFor="email" error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={inputClass(Boolean(errors.email))}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <FormField label="Date" htmlFor="date" error={errors.date}>
          <input
            id="date"
            name="date"
            type="date"
            value={values.date}
            onChange={handleChange}
            aria-invalid={Boolean(errors.date)}
            aria-describedby={errors.date ? "date-error" : undefined}
            className={inputClass(Boolean(errors.date))}
          />
        </FormField>
        <FormField label="Time slot" htmlFor="time" error={errors.time}>
          <select
            id="time"
            name="time"
            value={values.time}
            onChange={handleChange}
            aria-invalid={Boolean(errors.time)}
            aria-describedby={errors.time ? "time-error" : undefined}
            className={inputClass(Boolean(errors.time))}
          >
            <option value="">Choose a time</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="Guests" htmlFor="guests" error={errors.guests}>
          <input
            id="guests"
            name="guests"
            type="number"
            min={1}
            max={MAX_GUESTS}
            value={values.guests}
            onChange={handleChange}
            aria-invalid={Boolean(errors.guests)}
            aria-describedby={errors.guests ? "guests-error" : undefined}
            className={inputClass(Boolean(errors.guests))}
          />
        </FormField>
      </div>

      <FormField label="Special requests (optional)" htmlFor="specialRequests" error={errors.specialRequests}>
        <textarea
          id="specialRequests"
          name="specialRequests"
          rows={3}
          value={values.specialRequests}
          onChange={handleChange}
          aria-invalid={Boolean(errors.specialRequests)}
          aria-describedby={errors.specialRequests ? "specialRequests-error" : undefined}
          className={inputClass(Boolean(errors.specialRequests))}
        />
      </FormField>

      <button
        type="submit"
        className="inline-flex min-h-11 w-full items-center justify-center rounded-full bg-[#E86F8A] px-6 py-3 text-[10px] font-bold uppercase tracking-[.14em] text-[#36242B] shadow-[0_6px_20px_rgba(232,111,138,0.22)] transition-colors hover:bg-[#B74460] hover:text-white sm:w-auto"
      >
        Reserve my table
      </button>
    </form>
  );
};

export default ReservationForm;
