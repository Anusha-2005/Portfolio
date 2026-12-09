import type { Metadata } from "next";
import "./globals.css";

const title = "Palaparthi Anusha | AI & Data Engineering";
const description = "Explore Palaparthi Anusha’s retail analytics, machine learning and full-stack projects. B.Tech CSE at K L University, class of 2027.";
export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-flax-beta-e9im797hmn.vercel.app"),
  title, description,
  authors: [{ name: "Palaparthi Anusha" }],
  openGraph: { type: "website", title, description, siteName: "Palaparthi Anusha" },
  twitter: { card: "summary_large_image", title, description },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a>{children}</body></html>;
}
