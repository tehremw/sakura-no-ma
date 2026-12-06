"use client";
// Client Component because it keeps the form values, errors and booking in
// useState and reacts to typing (onChange) and submitting (onSubmit).
// The instant checks below are only a UX layer: the real booking is made by the
// createReservationAction Server Action, which validates again on the server.

import { useActionState, useState } from "react";
import type { FC } from "react";
import FormField from "@/components/FormField";
import ReservationSummary from "@/components/ReservationSummary";
import SubmitButton from "@/components/SubmitButton";
import { createReservationAction } from "@/app/actions/reservations";
import { idleState } from "@/lib/actionState";
import { TIME_SLOTS, MAX_GUESTS } from "@/data/reservation";
import { getTodayIso, validateReservation } from "@/lib/validateReservation";
import type { ReservationErrors, ReservationFormValues } from "@/types/reservation";

const emptyForm: ReservationFormValues = {
  name: "",
  phone: "",
  email: "",
  date: "",
  time: "",
  guests: "2",
  specialRequests: "",
};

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
  // result of the Server Action (booking, or errors found by the server)
  const [state, formAction] = useActionState(createReservationAction, idleState);
  const [editedFields, setEditedFields] = useState<Record<string, boolean>>({}); // fields changed since the last submit
  const [dismissedReference, setDismissedReference] = useState<string | null>(null);
  const booking = state.booking && state.booking.reference !== dismissedReference ? state.booking : null;
  // client messages first, then messages that came back from the server
  const shown: ReservationErrors = {
    ...Object.fromEntries(Object.entries(state.errors ?? {}).filter(([field]) => !editedFields[field])),
    ...errors,
  };

  // One handler for all fields: the input's "name" attribute tells us which value to update
  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined })); // clear that field's error
    setEditedFields((current) => ({ ...current, [name]: true }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    const foundErrors = validateReservation(values, getTodayIso());
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) {
      event.preventDefault(); // show errors, do not send anything to the server
      return;
    }
    setEditedFields({}); // valid: the form action (Server Action) now runs
  }

  function handleNewBooking() {
    setDismissedReference(state.booking?.reference ?? null);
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
      action={formAction}
      onSubmit={handleSubmit}
      noValidate
      className="min-w-0 space-y-5 rounded-3xl border border-[#F3D5DC] bg-white p-5 sm:p-7"
    >
      <FormField label="Full name" htmlFor="name" error={shown.name}>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={handleChange}
          aria-invalid={Boolean(shown.name)}
          aria-describedby={shown.name ? "name-error" : undefined}
          className={inputClass(Boolean(shown.name))}
        />
      </FormField>

      <div className="grid gap-5 sm:grid-cols-2">
        <FormField label="Phone" htmlFor="phone" error={shown.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange}
            aria-invalid={Boolean(shown.phone)}
            aria-describedby={shown.phone ? "phone-error" : undefined}
            className={inputClass(Boolean(shown.phone))}
          />
        </FormField>
        <FormField label="Email" htmlFor="email" error={shown.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(shown.email)}
            aria-describedby={shown.email ? "email-error" : undefined}
            className={inputClass(Boolean(shown.email))}
          />
        </FormField>
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <FormField label="Date" htmlFor="date" error={shown.date}>
          <input
            id="date"
            name="date"
            type="date"
            value={values.date}
            onChange={handleChange}
            aria-invalid={Boolean(shown.date)}
            aria-describedby={shown.date ? "date-error" : undefined}
            className={inputClass(Boolean(shown.date))}
          />
        </FormField>
        <FormField label="Time slot" htmlFor="time" error={shown.time}>
          <select
            id="time"
            name="time"
            value={values.time}
            onChange={handleChange}
            aria-invalid={Boolean(shown.time)}
            aria-describedby={shown.time ? "time-error" : undefined}
            className={inputClass(Boolean(shown.time))}
          >
            <option value="">Choose a time</option>
            {TIME_SLOTS.map((slot) => (
              <option key={slot} value={slot}>
                {slot}
              </option>
            ))}
          </select>
        </FormField>
        <FormField label="Guests" htmlFor="guests" error={shown.guests}>
          <input
            id="guests"
            name="guests"
            type="number"
            min={1}
            max={MAX_GUESTS}
            value={values.guests}
            onChange={handleChange}
            aria-invalid={Boolean(shown.guests)}
            aria-describedby={shown.guests ? "guests-error" : undefined}
            className={inputClass(Boolean(shown.guests))}
          />
        </FormField>
      </div>

      <FormField label="Special requests (optional)" htmlFor="specialRequests" error={shown.specialRequests}>
        <textarea
          id="specialRequests"
          name="specialRequests"
          rows={3}
          value={values.specialRequests}
          onChange={handleChange}
          aria-invalid={Boolean(shown.specialRequests)}
          aria-describedby={shown.specialRequests ? "specialRequests-error" : undefined}
          className={inputClass(Boolean(shown.specialRequests))}
        />
      </FormField>

      {state.message && !state.ok && (
        <p role="alert" className="text-sm text-[#A63D56]">
          {state.message}
        </p>
      )}

      <SubmitButton pendingText="Reserving…">Reserve my table</SubmitButton>
    </form>
  );
};

export default ReservationForm;
