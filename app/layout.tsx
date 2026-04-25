import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Youssef Jouini | AI Engineering Portfolio",
  description:
    "Portfolio professionnel de Youssef Jouini, étudiant ingénieur en Intelligence Artificielle à ESPRIT et CTO de iDeep.",
  openGraph: {
    title: "Youssef Jouini | AI Engineering Portfolio",
    description:
      "Projets IA, développement full-stack, expériences, formation et certifications.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className="dark">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
