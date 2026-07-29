import type { Metadata } from "next";
import { display, body } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vibe Check Cafe | Hyderabad's Best Smash Burgers",
  description: "Experience the best smash burgers in Hyderabad at Vibe Check Cafe. Bold flavors, hand-formed patties, and vibrant vibes. Order online or visit our branches in Tolichowki and Malakpet.",
  keywords: ["Vibe Check Cafe", "Smash Burgers", "Hyderabad Burgers", "Tolichowki Cafe", "Malakpet Burgers", "Best Burgers Hyderabad"],
  icons: {
    icon: "/images/logo.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-body bg-surface-0 text-text-primary selection:bg-brand-light selection:text-brand">
        {children}
      </body>
    </html>
  );
}
