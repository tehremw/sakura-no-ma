import Link from "next/link";

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "light";
}

const styles = {
  primary: "border border-[#E86F8A] bg-[#E86F8A] text-[#36242B] hover:border-[#B74460] hover:bg-[#B74460] hover:text-white",
  outline: "border border-[#F3D5DC] bg-white text-charcoal hover:border-[#E86F8A] hover:bg-[#FCEEF1]",
  light: "border border-white bg-white text-charcoal hover:border-[#F3D5DC] hover:bg-[#FFF9FA]",
};

export default function ButtonLink({ href, children, variant = "primary" }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3.5 text-[10px] font-bold uppercase tracking-[.13em] shadow-[0_6px_20px_rgba(232,111,138,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(232,111,138,0.28)] ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}
