import type { Metadata } from "next";
import Script from "next/script";
import { Syne, DM_Mono } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import "./globals.css";

const syne = Syne({ subsets: ["latin"], weight: ["400", "600", "700", "800"], variable: "--font-syne" });
const mono = DM_Mono({ subsets: ["latin"], weight: ["300", "400", "500"], variable: "--font-mono" });


export const metadata: Metadata = {
  metadataBase: new URL("https://olanrewajubasit.vercel.app"),
  title: {
    default: "Olanrewaju Basit | Full-Stack Developer",
    template: "%s | Olanrewaju Basit", // blog posts become "Post title | Olanrewaju Basit"
  },
  description:
    "Official portfolio of Olanrewaju Basit Oluwanifemi – Full-stack developer specializing in the MERN stack, journal submission platforms, and scalable web apps. Creator of DSDHJ.ng and DomainJournals.com.",
  keywords: [
    "Olanrewaju Basit", "MERN Developer", "Full Stack Developer", "DSDHJ", "DomainJournals",
    "Nigeria Developer", "Academic Journal Platform", "React Developer", "Node.js", "MongoDB",
  ],
  authors: [{ name: "Olanrewaju Basit Oluwanifemi" }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Olanrewaju Basit | Full-Stack Developer",
    description: "Building scalable web platforms. Creator of DSDHJ.ng and DomainJournals.com.",
    url: "https://olanrewajubasit.vercel.app/",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  verification: {
    google: "zrV6vMjxLzBwCMiYEaU4bLRIf6pOHMfOIZMLS9Fu9Tw",
  },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syne.variable} ${mono.variable}`}>
      <body>
        <div className="blob" />
        <Nav />
        {children}
        <Footer />
        <Script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "4a17776aea394454ab064ba3c13273ae"}'
        />
      </body>
    </html>
  );
}