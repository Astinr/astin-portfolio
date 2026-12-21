import type { Metadata } from "next";
import "./globals.css";

const url = "https://astin-portfolio.vercel.app/";
const description = "Explore Astin Rodrigues’s AI and full-stack projects, including HealthMate AI, a course generator, and Python data analysis work at RDL Technologies.";
const images = [{ url: "/share.png", width: 1200, height: 630, alt: "Astin Rodrigues | AI & Full Stack Developer" }];

export const metadata: Metadata = {
  metadataBase: new URL(url),
  alternates: { canonical: url },
  title: {
    default: "Astin Rodrigues | AI & Full Stack Developer",
    template: "%s | Astin Rodrigues",
  },

  description,

  keywords: [
    "Astin Rodrigues",
    "AI Developer",
    "Machine Learning Developer",
    "Generative AI Developer",
    "Full Stack Developer",
    "Python Developer",
    "Prompt Engineer",
    "Data Analyst",
    "Agentic AI",
    "MCA Graduate",
    "Developer Portfolio",
  ],

  authors: [
    {
      name: "Astin Rodrigues",
    },
  ],

  creator: "Astin Rodrigues",

  publisher: "Astin Rodrigues",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    url, images,
    title: "Astin Rodrigues | AI & Full Stack Developer",

    description,

    siteName: "Astin Rodrigues Portfolio",

    locale: "en_IN",

    type: "website",
  },

  twitter: {
    images,
    card: "summary_large_image",

    title: "Astin Rodrigues | AI & Full Stack Developer",

    description,
  },

  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Astin Rodrigues",
          jobTitle: "AI & Full Stack Developer",
          url,
          sameAs: ["https://github.com/Astinr", "https://www.linkedin.com/in/astin-rodrigues"],
        }) }} />
        {children}
      </body>
    </html>
  );
}