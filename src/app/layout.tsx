import type { Metadata } from "next";
import "./globals.css";
import "./details.css";
import { fontVariables } from "@/lib/fonts";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { SITE_URL } from "@/lib/site";
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Manish Chaudhary — Software Developer",
    template: "%s · Manish Chaudhary",
  },
  description:
    "Software developer building web applications, APIs and developer tools with TypeScript, React and Node.js.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Manish Chaudhary — Software Developer",
    description: "Web applications. Thoughtful APIs. Reliable tools.",
    type: "website",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${fontVariables} paper-grain font-sans antialiased bg-background text-foreground`}
      >
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
