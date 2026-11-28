// Small helpers for showing prices and dates the same way on every page.

export function formatPrice(price: number): string {
  // "en-US" is fixed so the server and the browser print the same text
  return `Rs. ${price.toLocaleString("en-US")}`;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

// Turns "2026-11-29" into "29 Nov 2026" (no Date object, so no timezone surprises)
export function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  return `${Number(day)} ${MONTHS[Number(month) - 1]} ${year}`;
}
