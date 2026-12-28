import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "I Ching · El Oráculo Chino",
  description:
    "Portal interactivo del I Ching con tres módulos: Mesa Ritual, Espejo de Mutaciones y Ciclo de las Estaciones.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
