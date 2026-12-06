// Small coloured pill for a reservation status (only palette colours from globals.css)
const styles: Record<string, string> = {
  PENDING: "bg-[#FCEEF1] text-[#A63D56] border-[#F3D5DC]",
  CONFIRMED: "bg-[#EAF4EC] text-[#42684D] border-[#CFE3D3]",
  CANCELLED: "bg-white text-[#7A5C66] border-[#F3D5DC]",
  COMPLETED: "bg-[#FADCE4] text-[#36242B] border-[#F7B9C8]",
};

export default function StatusBadge({ status }: { status: string }) {
  return (
    <span className={`inline-flex items-center rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-[.14em] ${styles[status] ?? styles.PENDING}`}>
      {status.toLowerCase()}
    </span>
  );
}
