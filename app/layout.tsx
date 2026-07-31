import type { Metadata } from "next";
import { Sora, Space_Grotesk, Inter } from "next/font/google";
import { site, siteMetadataDefaults } from "@/content/site";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import "./globals.css";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", display: "swap", weight: ["500", "600", "700", "800"] });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk", display: "swap", weight: ["500", "600", "700"] });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap", weight: ["400", "500", "600"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: siteMetadataDefaults.title, template: `%s | ${site.brand}` },
  description: siteMetadataDefaults.description,
  keywords: [...siteMetadataDefaults.keywords],
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.brand,
    title: siteMetadataDefaults.title,
    description: siteMetadataDefaults.description,
    locale: "en_US",
    images: [{ url: "/images/real/coach-back-1.jpg", width: 1200, height: 630, alt: site.brand }],
  },
  twitter: { card: "summary_large_image", title: siteMetadataDefaults.title, description: siteMetadataDefaults.description },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["LocalBusiness", "ExerciseGym"],
      "@id": `${site.url}/#business`,
      name: site.brand,
      image: `${site.url}/images/real/coach-back-1.jpg`,
      url: site.url,
      telephone: site.contact.phone,
      email: site.contact.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "27 Mosalasi Street, Sano",
        addressLocality: site.location.city,
        addressRegion: site.location.state,
        addressCountry: "NG",
      },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "07:00",
          closes: "22:00",
        },
      ],
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#coach`,
      name: site.name,
      jobTitle: "Fitness Coach",
      worksFor: { "@id": `${site.url}/#business` },
      url: site.url,
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sora.variable} ${spaceGrotesk.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-background font-body text-foreground antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
