import type { Metadata } from "next";
import { Inter, Sora, Cinzel } from "next/font/google";
import { ThemeProvider } from "@/contexts/ThemeContext";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const sora = Sora({ subsets: ["latin"], variable: "--font-sora", weight: ["700", "800"] });
const cinzel = Cinzel({ subsets: ["latin"], variable: "--font-cinzel", weight: ["700", "800", "900"] });

export const metadata: Metadata = {
  title: "Idioma — Learn Any Language",
  description: "Master any language with courses from expert instructors.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.variable} ${sora.variable} ${cinzel.variable} ${inter.className} min-h-full antialiased`}
        style={{ background: "var(--bg)", color: "var(--text)" }}>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
