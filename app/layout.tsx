import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Manual de Hermes en español — El asistente de IA que trabaja para ti",
  description:
    "Guía completa e interactiva de Hermes Agent (Nous Research) en español: instalación, ejemplos para asistentes, freelancers, bienes raíces y managers de artistas, automatizaciones, Telegram, WhatsApp y más.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-zinc-950 font-sans text-zinc-200">{children}</body>
    </html>
  );
}
