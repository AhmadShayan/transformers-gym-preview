import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";

const anton = Anton({ subsets: ["latin"], weight: ["400"], variable: "--font-display" });
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://transformers-gym-preview.vercel.app"),
  title: "Transformers Gym & Fitness Centre — Johar Town, Lahore",
  description:
    "Transform your body. Transformers Gym in Johar Town — heavy iron, full fitness, personal trainers who care. 4.4★ rated by 116 members.",
  openGraph: {
    title: "Transformers Gym — Johar Town, Lahore",
    description: "Heavy iron. Real trainers. 116+ transformations and counting.",
    images: ["/photos/hero.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${inter.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
