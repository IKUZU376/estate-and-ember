import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Estate & Ember — Luxury Wood-Fired Coffee Roastery",
  description: "Experience the sensory pilgrimage of Estate & Ember. Curating rare micro-lot single-origin coffee beans, slowly roasted over open seasoned cherrywood embers.",
  keywords: ["luxury coffee", "wood-fired roasting", "single-origin coffee", "micro-lot coffee", "specialty roastery", "estate and ember"],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Estate & Ember — Luxury Wood-Fired Coffee Roastery",
    description: "Curating rare micro-lot single-origin coffee beans roasted over open seasoned cherrywood embers.",
    url: "https://estateandember.com",
    siteName: "Estate & Ember",
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
