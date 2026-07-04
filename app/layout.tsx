import type { Metadata } from "next";
import { Inter, Sora, Cinzel } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["700", "800"],
});

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Idioma — Learn Any Language",
  description:
    "Master any language with courses from expert instructors. Start your free trial today.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`${inter.variable} ${sora.variable} ${cinzel.variable} ${inter.className} min-h-full bg-zinc-950 text-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
