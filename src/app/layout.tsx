import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { InitialPageLoader } from "@/components/ui/initial-page-loader";

import "./globals.css";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: "Mateus Reinaux | Frontend e IA",
  description:
    "Landing page portfolio de Mateus Reinaux, com foco em design editorial tech, frontend e desenvolvimento de IA.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body className={`${bricolage.variable} ${instrument.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange>
          <InitialPageLoader />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
