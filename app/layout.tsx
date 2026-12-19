import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Astin Rodrigues | AI & Full Stack Developer",
    template: "%s | Astin Rodrigues",
  },

  description:
    "Astin Rodrigues is an MCA graduate specializing in Artificial Intelligence, Generative AI, Full Stack Development, Python and Data Analytics. Explore projects, technical skills and professional experience.",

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
    "Bangalore",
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
    title: "Astin Rodrigues | AI & Full Stack Developer",

    description:
      "Explore my AI projects, technical skills, professional experience and innovative software solutions.",

    siteName: "Astin Rodrigues Portfolio",

    locale: "en_IN",

    type: "website",
  },

  twitter: {
    card: "summary_large_image",

    title: "Astin Rodrigues | AI & Full Stack Developer",

    description:
      "AI, Generative AI, Full Stack Development and innovative technology solutions.",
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
        {children}
      </body>
    </html>
  );
}