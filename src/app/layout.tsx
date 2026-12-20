import type { Metadata } from "next";
import localFont from "next/font/local";
import { school } from "@/content/school";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const jakarta = localFont({
  src: "../fonts/plus-jakarta-sans.woff2",
  weight: "200 800",
  variable: "--font-jakarta",
  display: "swap",
});

const playfair = localFont({
  src: "../fonts/playfair-display.woff2",
  weight: "400 900",
  variable: "--font-playfair",
  display: "swap",
});

const mukta = localFont({
  src: "../fonts/mukta-devanagari.woff2",
  weight: "600",
  variable: "--font-mukta",
  display: "swap",
  preload: false,
});

const title = `${school.name}, Boring Road, Patna | Nursery to Class 10 School`;
const description = `${school.name} is a school and nursery in Patna, Bihar, on Boring Road. Admissions open for ${school.classes}. See academics, facilities, courses by class and send an admission enquiry.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: school.name,
  keywords: [
    "school in Patna",
    "nursery school in Patna",
    "best school in Patna",
    "school on Boring Road",
    "nursery admission Patna",
    "school admission Patna",
    "pre-primary school Patna",
    school.name,
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title,
    description,
    url: "/",
    siteName: school.name,
    locale: "en_IN",
    type: "website",
    images: [{ url: "/images/hero-students.jpg", width: 2390, height: 1142 }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${jakarta.variable} ${playfair.variable} ${mukta.variable} antialiased`}
    >
      {/* Browser extensions (e.g. ColorZilla's cz-shortcut-listen) add
          attributes to <body> before React loads. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
