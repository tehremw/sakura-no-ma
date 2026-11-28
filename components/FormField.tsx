interface FormFieldProps {
  label: string;
  htmlFor: string; // id of the input inside
  error?: string; // message shown under the input when it is invalid
  children: React.ReactNode; // the input, select or textarea
}

// Label + input + error message. Used for every field of the reservation form.
export default function FormField({ label, htmlFor, error, children }: FormFieldProps) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={htmlFor}
        className="mb-2 block text-[10px] font-bold uppercase tracking-[.14em] text-[#7A5C66]"
      >
        {label}
      </label>
      {children}
      {error && (
        <p
          id={`${htmlFor}-error`}
          role="alert"
          className="mt-2 text-xs font-semibold leading-5 text-[#A63D56]"
        >
          {error}
        </p>
      )}
    </div>
  );
}
