import Link from "next/link";

type BackToHomeProps = {
  className?: string;
};

export default function BackToHome({ className = "" }: BackToHomeProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/40 px-4 py-2 text-sm tracking-wide text-[var(--gold-soft)] transition-colors hover:border-[var(--gold)] hover:bg-[var(--gold)]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold)] ${className}`.trim()}
    >
      <span aria-hidden="true">←</span>
      <span>Volver al inicio</span>
    </Link>
  );
}
