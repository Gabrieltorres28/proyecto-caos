import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Academias | Estado de Pagos",
  description: "Demo de seguimiento de cuotas y recordatorios por WhatsApp."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
