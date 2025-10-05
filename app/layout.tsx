import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Artha Shri Finserv – Empowering Your Financial Goals",
  description:
    "Artha Shri Finserv helps individuals and families achieve financial goals with expert investment guidance. SEBI-registered entity ensuring trust and professionalism.",
  keywords:
    "Investment, Financial Planning, Wealth Management, SEBI Registered, Artha Shri Finserv",
  authors: [{ name: "Artha Shri Finserv" }],
  openGraph: {
    title: "Artha Shri Finserv – Financial Guidance You Can Trust",
    description:
      "Simplifying investments with expert guidance and personalized service. Build wealth confidently with Artha Shri Finserv.",
    url: "https://www.yourdomain.com",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Artha Shri Finserv Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Artha Shri Finserv – Empowering Your Financial Goals",
    description:
      "Simplifying investments with expert guidance. Build wealth confidently.",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FinancialService",
              name: "Artha Shri Finserv",
              url: "https://www.yourdomain.com",
              logo: "https://www.yourdomain.com/logo.png",
              description:
                "Artha Shri Finserv helps individuals and families achieve financial goals with expert investment guidance. SEBI-registered entity ensuring trust and professionalism.",
              areaServed: "IN",
              sameAs: [
                "https://www.linkedin.com/company/arthashrifinserv",
                "https://www.facebook.com/arthashrifinserv",
              ],
              founder: {
                "@type": "Person",
                name: "Your Name",
              },
              foundingDate: "2025-01-01",
            }),
          }}
        />

        {children}
      </body>
    </html>
  );
}
