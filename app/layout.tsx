import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Calculadora Financiera Celred — ADDI & SISTECREDITO",
  description: "Sistema inteligente para el cálculo de flujo de operaciones de financiamiento, comisiones y ganancia neta para asesores.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-[#08090f] text-[#f1f5f9] font-sans" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}

