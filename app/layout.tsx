import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { getPortfolioData } from "@/lib/utils";

const data = getPortfolioData();

export const metadata: Metadata = {
  metadataBase: new URL(data.socials.portfolio || "http://localhost:3000"),
  title: {
    default: `${data.personal.name} | ${data.personal.title}`,
    template: `%s | ${data.personal.name}`,
  },
  description: data.personal.aboutLong || data.personal.about,
  keywords: [
    data.personal.name,
    data.personal.title,
    "Portfolio",
    "Frontend Engineer",
    "Web Developer",
    "React Developer",
    ...data.skills.frontend.map(s => s.name),
    ...data.skills.backend.map(s => s.name),
    ...data.skills.uiLibraries.map(s => s.name),
    ...data.skills.tools.map(s => s.name),
    data.personal.location
  ],
  authors: [{ name: data.personal.name, url: data.socials.portfolio }],
  creator: data.personal.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: data.socials.portfolio,
    title: `${data.personal.name} | ${data.personal.title}`,
    description: data.personal.about,
    siteName: `${data.personal.name} Portfolio`,
    images: [
      {
        url: data.personal.linkedInProfileImage || data.personal.profileImage,
        width: 1200,
        height: 630,
        alt: `${data.personal.name} Profile Image`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${data.personal.name} | ${data.personal.title}`,
    description: data.personal.about,
    // creator: data.socials.twitter ? `@${data.socials.twitter.split('/').pop()}` : undefined,
    images: [data.personal.linkedInProfileImage || data.personal.profileImage,],
  },
  alternates: {
    canonical: data.socials.portfolio,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased font-sans">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem disableTransitionOnChange={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
