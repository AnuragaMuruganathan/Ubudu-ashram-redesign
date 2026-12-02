import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const cinzel = localFont({
  src: [
    { path: "../public/fonts/cinzel-regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/cinzel-medium.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/cinzel-semibold.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-cinzel",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ubudashram.org"),
  title: "Anand Ashram Ubud | Yoga, Meditation & Spiritual Sadhana",
  description:
    "A centre for wellbeing and self-empowerment in Ubud, Bali. Discover daily yoga, meditation, chanting, spiritual talks and ashram stays.",
  alternates: { canonical: "/" },
  icons: { icon: "/images/ashram-emblem.png" },
  openGraph: {
    title: "Anand Ashram Ubud",
    description: "Return to the stillness within through yoga, meditation and seva.",
    images: [{ url: "/images/ashram-hero-1280.webp", width: 1280, height: 600, alt: "Anand Ashram temple in Ubud" }],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anand Ashram Ubud",
    description: "Yoga, meditation and spiritual sadhana in Ubud, Bali.",
    images: ["/images/ashram-hero-1280.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: "#17372f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cinzel.variable}>
      <body>{children}</body>
    </html>
  );
}
