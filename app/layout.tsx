
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://wishesandblessings.net"),

  title: {
    default: "CSR Implementation Partner in India | Wishes and Blessings",
    template: "%s | Wishes and Blessings",
  },

  description:
    "Partner with Wishes and Blessings for corporate CSR projects in India. Explore education, nutrition, elderly care, skill development and customised CSR initiatives.",

  keywords: [
    "CSR Implementation Partner in India",
    "Corporate CSR Partnership",
    "CSR NGO in India",
    "CSR Activities for Companies",
    "Customised CSR Projects",
    "Employee Volunteering Programmes",
    "Education CSR Projects",
    "Nutrition CSR Programmes",
    "Women Skill Development",
    "NGO for Corporate Partnerships",
  ],

  authors: [
    {
      name: "Wishes and Blessings",
      url: "https://wishesandblessings.net",
    },
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "CSR Implementation Partner in India | Wishes and Blessings",
    description:
      "Create meaningful social impact through corporate CSR partnerships in education, nutrition, elderly care and skill development.",
    url: "https://wishesandblessings.net/",
    siteName: "Wishes and Blessings",
    locale: "en_IN",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "CSR Partnerships | Wishes and Blessings",
    description:
      "Partner with Wishes and Blessings to create sustainable and measurable social impact across India.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
