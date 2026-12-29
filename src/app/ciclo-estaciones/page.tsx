import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ciclo de las Estaciones (28 Días) · I Ching",
  description:
    "Acompaña tu proceso con el ciclo lunar de 28 días y la sabiduría del I Ching.",
};

export default function CicloEstacionesPage() {
  return (
    <main className="flex h-dvh w-full flex-col overflow-hidden bg-[#0b0b0b]">
      <div className="z-50 flex min-h-[48px] w-full shrink-0 items-center gap-3 overflow-x-auto border-b border-[#d4af37]/25 bg-[#0f0d0a]/95 px-4 py-2.5 shadow-[0_2px_10px_rgba(0,0,0,0.35)]">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#d4af37]/55 bg-[#d4af37]/[0.06] px-4 py-1.5 text-sm font-medium tracking-wide text-[#f3e7c2] transition hover:border-[#d4af37] hover:bg-[#d4af37]/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
        >
          <span aria-hidden="true">←</span>
          <span>Volver a las 4 Monedas</span>
        </Link>
      </div>
      <iframe
        src="/modulos/ciclo-estaciones.html"
        title="Ciclo de las Estaciones (28 Días) — I Ching"
        className="min-h-0 w-full flex-1 border-0"
      />
    </main>
  );
}
