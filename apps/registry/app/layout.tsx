import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Délibéra UI",
  description: "Registry de composants de la plateforme de délibération",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
