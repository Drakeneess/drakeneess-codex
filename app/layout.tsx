import type { Metadata } from "next";
import "./globals.css";
import { CODEX_BRAND } from "@/lib/codex-brand";

export const metadata: Metadata = {
  metadataBase: new URL("https://codex.thedarkestadvance.com"),
  title: CODEX_BRAND,
  description: "Un archivo vivo de historias imposibles.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="min-h-screen font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
