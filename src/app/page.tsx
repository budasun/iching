import Link from "next/link";

type Modulo = {
  nombre: string;
  descripcion: string;
  href: string;
  caracteres: [string, string, string, string]; // top, right, bottom, left
  cta: string;
  destacada?: boolean;
};

const MODULOS: Modulo[] = [
  {
    nombre: "I Ching y Jung",
    descripcion: "Oráculo, 64 Hexagramas y Psicología Profunda",
    href: "/iching-jung",
    caracteres: ["易", "經", "心", "靈"],
    cta: "Entrar a I Ching y Jung",
    destacada: true,
  },
  {
    nombre: "Mesa Ritual (6 Monedas)",
    descripcion: "Lanza las monedas y construye tu hexagrama.",
    href: "/mesa-ritual",
    caracteres: ["天", "地", "人", "和"],
    cta: "Entrar a la Mesa Ritual",
  },
  {
    nombre: "Espejo de las Mutaciones",
    descripcion: "Contempla los hexagramas y sus transformaciones.",
    href: "/espejo-mutaciones",
    caracteres: ["陰", "陽", "變", "化"],
    cta: "Entrar al Espejo",
  },
  {
    nombre: "Ciclo de las Estaciones (28 Días)",
    descripcion: "Recorre el ciclo lunar de 28 días con el I Ching.",
    href: "/ciclo-estaciones",
    caracteres: ["春", "夏", "秋", "冬"],
    cta: "Entrar al Ciclo",
  },
];

function MonedaChina({
  caracteres,
  label,
  destacada = false,
}: {
  caracteres: [string, string, string, string];
  label: string;
  destacada?: boolean;
}) {
  const [top, right, bottom, left] = caracteres;
  return (
    <svg
      viewBox="0 0 240 240"
      role="img"
      aria-label={label}
      className={`h-40 w-40 md:h-36 md:w-36 lg:h-40 lg:w-40 transition-all duration-500 ${
        destacada
          ? "drop-shadow-[0_0_22px_rgba(246,220,132,0.75)] group-hover:drop-shadow-[0_0_30px_rgba(255,232,150,0.95)]"
          : "drop-shadow-[0_10px_18px_rgba(0,0,0,0.7)] group-hover:drop-shadow-[0_0_18px_rgba(212,175,55,0.75)]"
      }`}
    >
      <defs>
        <radialGradient id={`coinFace-${label}`} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor={destacada ? "#fff8d2" : "#fff3b8"} />
          <stop offset="18%" stopColor={destacada ? "#ffe58c" : "#f1d97a"} />
          <stop offset="45%" stopColor={destacada ? "#e6bd43" : "#d4af37"} />
          <stop offset="75%" stopColor={destacada ? "#b37b22" : "#a06a1f"} />
          <stop offset="100%" stopColor="#6f4512" />
        </radialGradient>
        <radialGradient id={`coinFaceDark-${label}`} cx="70%" cy="75%" r="70%">
          <stop offset="0%" stopColor="#c9982f" stopOpacity="0" />
          <stop offset="100%" stopColor="#3a2208" stopOpacity={destacada ? "0.38" : "0.55"} />
        </radialGradient>
        <linearGradient id={`rim-${label}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff2b8" />
          <stop offset="50%" stopColor={destacada ? "#e0ad36" : "#b8872a"} />
          <stop offset="100%" stopColor={destacada ? "#9b6319" : "#7a4c14"} />
        </linearGradient>
        <filter id={`innerShadow-${label}`} x="-10%" y="-10%" width="130%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000" floodOpacity="0.55" />
        </filter>
      </defs>

      {/* Outer coin body */}
      <circle
        cx="120"
        cy="120"
        r="112"
        fill={`url(#coinFace-${label})`}
        stroke={`url(#rim-${label})`}
        strokeWidth={destacada ? "7" : "5"}
      />
      {destacada && (
        <circle cx="120" cy="120" r="117" fill="none" stroke="#fff0b3" strokeWidth="2.5" opacity="0.9" />
      )}
      <circle cx="120" cy="120" r="112" fill={`url(#coinFaceDark-${label})`} />

      {/* Worn texture rings */}
      <circle cx="120" cy="120" r="100" fill="none" stroke="#7a5318" strokeWidth="1.5" opacity="0.7" />
      <circle cx="120" cy="120" r="96" fill="none" stroke="#f6e2a0" strokeWidth="0.8" opacity="0.55" />
      <circle cx="120" cy="120" r="74" fill="none" stroke="#7a5318" strokeWidth="1.5" opacity="0.75" />
      <circle cx="120" cy="120" r="70" fill="none" stroke="#f6e2a0" strokeWidth="0.8" opacity="0.5" />

      {/* Decorative dots around the ring */}
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const cx = 120 + 85 * Math.cos(angle);
        const cy = 120 + 85 * Math.sin(angle);
        return <circle key={i} cx={cx} cy={cy} r="2.2" fill="#6f4512" opacity="0.55" />;
      })}

      {/* Square hole (ancient coin) */}
      <g filter={`url(#innerShadow-${label})`}>
        <rect x="92" y="92" width="56" height="56" rx="2" fill="#141210" stroke="#6f4512" strokeWidth="2.5" />
        <rect x="95.5" y="95.5" width="49" height="49" rx="1" fill="none" stroke="#d4af37" strokeWidth="0.8" opacity="0.6" />
      </g>

      {/* Characters around the square hole */}
      <text x="120" y="62" textAnchor="middle" fontSize="26" fontFamily="Georgia, 'Noto Serif SC', serif" fill="#5a3510" opacity="0.92">
        {top}
      </text>
      <text x="120" y="198" textAnchor="middle" fontSize="26" fontFamily="Georgia, 'Noto Serif SC', serif" fill="#5a3510" opacity="0.92">
        {bottom}
      </text>
      <text x="52" y="129" textAnchor="middle" fontSize="26" fontFamily="Georgia, 'Noto Serif SC', serif" fill="#5a3510" opacity="0.92">
        {left}
      </text>
      <text x="188" y="129" textAnchor="middle" fontSize="26" fontFamily="Georgia, 'Noto Serif SC', serif" fill="#5a3510" opacity="0.92">
        {right}
      </text>

      {/* Subtle highlight */}
      <ellipse cx="95" cy="78" rx="38" ry="22" fill="white" opacity="0.12" />
    </svg>
  );
}

function MonedaPortal({ modulo }: { modulo: Modulo }) {
  const destacada = Boolean(modulo.destacada);
  return (
    <Link
      href={modulo.href}
      className={`group flex flex-col items-center rounded-2xl px-2 py-1.5 text-center outline-none transition-transform duration-300 focus-visible:ring-2 focus-visible:ring-[#d4af37] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0a0a0a] sm:px-3 ${
        destacada ? "bg-[radial-gradient(ellipse_at_top,rgba(212,175,55,0.14),transparent_70%)]" : ""
      }`}
      aria-label={modulo.cta}
    >
      <div className="relative">
        <div
          className={`absolute inset-0 -z-10 scale-90 rounded-full blur-2xl transition-all duration-500 ${
            destacada
              ? "bg-[#f6dc84]/35 group-hover:scale-110 group-hover:bg-[#f6dc84]/55"
              : "bg-[#d4af37]/10 group-hover:scale-110 group-hover:bg-[#d4af37]/25"
          }`}
        />
        <div
          className={`rounded-full transition-transform duration-500 group-hover:-translate-y-2 group-hover:scale-[1.04] group-active:translate-y-0 group-active:scale-100 ${
            destacada
              ? "border-2 border-[#f6dc84]/85 p-1 shadow-[0_0_24px_rgba(212,175,55,0.55),0_0_55px_rgba(212,175,55,0.22)] group-hover:border-[#fff2b8] group-hover:shadow-[0_0_34px_rgba(246,220,132,0.8)]"
              : "border border-[#d4af37]/15 p-1"
          }`}
        >
          <MonedaChina caracteres={modulo.caracteres} label={modulo.nombre} destacada={destacada} />
        </div>
      </div>

      <div className="mt-4 max-w-[15rem] lg:max-w-[18rem]">
        <p
          className={`mb-1.5 text-[11px] uppercase tracking-[0.35em] ${
            destacada ? "font-semibold text-[#ffe58c]" : "text-[#d4af37]/70"
          }`}
        >
          Moneda {MODULOS.indexOf(modulo) + 1}
        </p>
        <h2
          className={`text-base font-semibold tracking-wide transition-colors duration-300 sm:text-lg lg:text-xl ${
            destacada ? "text-[#ffe9a3] group-hover:text-white" : "text-[#f3e7c2] group-hover:text-[#fff6cf]"
          }`}
        >
          {modulo.nombre}
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-[#d8ccb2]/85 sm:text-sm">
          {modulo.descripcion}
        </p>
        <span className="mt-4 inline-flex items-center gap-2 border-b border-transparent pb-0.5 text-[11px] uppercase tracking-[0.25em] text-[#d4af37]/90 transition-all duration-300 group-hover:border-[#d4af37]/60 group-hover:text-[#f0dca0]">
          Entrar
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#0a0a0a] px-6 py-4 text-[#f5efe6] sm:py-4">
      {/* Obsidian atmosphere */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(212,175,55,0.16),_transparent_50%),radial-gradient(ellipse_at_80%_80%,_rgba(120,72,20,0.18),_transparent_45%),radial-gradient(ellipse_at_20%_70%,_rgba(212,175,55,0.08),_transparent_40%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(212,175,55,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(212,175,55,0.5)_1px,transparent_1px)] [background-size:48px_48px]" />
      <div className="pointer-events-none absolute top-0 left-1/2 h-px w-[70%] -translate-x-1/2 bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent" />

      <header className="relative z-10 mb-4 text-center sm:mb-4">
        <p className="mb-1 text-xs font-medium uppercase tracking-[0.45em] text-[#d4af37]/85 sm:text-sm">
          Sabiduría ancestral · Libro de las Mutaciones
        </p>
        <div className="my-3 flex justify-center">
          <a
            href="https://a.co/d/0fXPPW74"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver libro I Ching y Jung en Amazon"
            className="block w-24 overflow-hidden rounded-2xl border border-amber-500/30 shadow-lg transition duration-300 hover:-translate-y-0.5 hover:border-amber-400/70 hover:shadow-amber-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] sm:w-28 md:w-32"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/iching_libro_amazon.jpg"
              alt="Portada del libro I Ching y Jung"
              width={768}
              height={1376}
              className="mx-auto h-auto w-full rounded-2xl object-cover"
            />
          </a>
        </div>
        <p className="mb-1 text-xs font-semibold tracking-wide text-[#fff3c4]">
          <a
            href="https://a.co/d/0fXPPW74"
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-amber-500/60 underline-offset-4 transition hover:text-white hover:decoration-amber-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
          >
            Ver en Amazon ↗
          </a>
        </p>
        <h1 className="font-serif text-3xl font-semibold tracking-[0.04em] text-[#f7f1df] sm:text-4xl md:text-5xl">
          El Oráculo Chino
          <span className="mt-1 block text-[#d4af37]">I Ching</span>
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-[#eee6d4] sm:text-base">
          Cuatro monedas antiguas. Cuatro puertas al oráculo. Elige una para comenzar tu consulta.
        </p>
        <div className="mx-auto mt-2 flex items-center justify-center gap-4 text-[#d4af37]/60">
          <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#d4af37]/60 sm:w-24" />
          <span className="text-2xl leading-none" aria-hidden="true">☯</span>
          <span className="h-px w-16 bg-gradient-to-l from-transparent to-[#d4af37]/60 sm:w-24" />
        </div>
      </header>

      <section
        className="relative z-10 grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4 md:gap-3 lg:gap-6"
        aria-label="Módulos del I Ching"
      >
        {MODULOS.map((modulo) => (
          <MonedaPortal key={modulo.href} modulo={modulo} />
        ))}
      </section>

      <footer className="relative z-10 mt-10 w-full max-w-6xl">
        <div className="rounded-2xl border border-[#d4af37]/25 bg-[#12100c]/90 p-5 shadow-[0_12px_40px_rgba(0,0,0,0.5)] sm:p-7">
          <div className="flex flex-col items-center gap-6 md:flex-row md:items-start md:gap-8">
            <a
              href="https://a.co/d/0fXPPW74"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ver libro I Ching y Jung en Amazon"
              className="mx-auto block w-28 shrink-0 overflow-hidden rounded-2xl border border-amber-500/30 shadow-lg transition duration-300 hover:-translate-y-0.5 hover:border-amber-400/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37] sm:w-32 md:mx-0 md:w-40"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/iching_libro_amazon.jpg"
                alt="Portada del libro I Ching y Jung: Sabiduría Ancestral, Psicología Profunda"
                width={768}
                height={1376}
                className="h-auto w-full rounded-2xl object-cover"
              />
            </a>

            <div className="flex-1 text-center md:text-left">
              <h2 className="font-serif text-xl font-semibold tracking-wide text-[#f7f1df] sm:text-2xl">
                I Ching y Jung: Sabiduría Ancestral, Psicología Profunda
              </h2>
              <p className="mt-1 text-xs font-medium uppercase tracking-[0.25em] text-[#d4af37]/85">
                Psic. Octavio Torres Ramírez
              </p>
              <div className="mt-3 space-y-2.5 text-[13px] leading-relaxed text-[#e5dbc5]/90 sm:text-sm">
                <p>
                  ¿Buscas una brújula para navegar las complejidades de la vida? El I Ching, libro de las
                  mutaciones, no es solo un oráculo, es una guía para el autoconocimiento y la transformación
                  personal. Este libro fusiona la milenaria sabiduría del I Ching con el profundo análisis de la
                  psicología de Carl Gustav Jung, ofreciendo una perspectiva única para entender tu presente y
                  forjar tu futuro.
                </p>
                <p>
                  Este es un libro vivo que, como decía Jung, nos permite consultar con un &ldquo;psicólogo
                  interior&rdquo;. A través de sus páginas, encontrarás la interpretación tradicional de los
                  hexagramas chinos, enriquecida con la visión junguiana. Descubre cómo las ideas de Jung sobre
                  el inconsciente colectivo, los arquetipos y la sincronicidad dan un nuevo significado a las
                  respuestas del oráculo, facilitando una verdadera alquimia personal.
                </p>
                <p>
                  Para que tu experiencia sea aún más intuitiva y profunda, cada hexagrama está ilustrado con
                  imágenes de motivos aztecas. Esta fusión visual inusual ayuda a anclar los conceptos abstractos
                  del I Ching en un contexto simbólico accesible y vibrante, abriendo una nueva vía para la
                  comprensión de sus mensajes.
                </p>
                <p>
                  Solo necesitas una pregunta, lanzar tres monedas y consultar este libro para encontrar la
                  claridad que buscas. Prepárate para embarcarte en un viaje de introspección y crecimiento,
                  donde la sabiduría ancestral se encuentra con la psicología moderna para iluminar el camino de
                  tu vida.
                </p>
              </div>
              <a
                href="https://a.co/d/0fXPPW74"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Adquiere el libro I Ching y Jung en Amazon"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#d4af37]/70 bg-[#d4af37]/15 px-5 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#fff3c4] transition hover:bg-[#d4af37]/25 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4af37]"
              >
                Adquiere el libro en Amazon
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
        <p className="mt-6 text-center text-xs uppercase tracking-[0.35em] text-[#d8ccb2]/45">
          Toca una moneda para entrar al oráculo
        </p>
      </footer>
    </main>
  );
}
