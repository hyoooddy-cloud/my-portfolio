import "./globals.css";
import type { Metadata } from "next";
import SiteHeader from "./components/SiteHeader";

export const metadata: Metadata = {
  metadataBase: new URL("https://my-portfolio-nu-eight-97.vercel.app"),
  title: "RYO — Visual Designer",
  description: "Personal and professional portfolio of RYO, Visual Designer.",
  openGraph: {
    title: "Ryo Portfolio",
    description: "Marketing Designer Portfolio",
    images: [
      {
        url: "/og",
        width: 1200,
        height: 630,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" data-scroll-behavior="smooth">
      <body className="bg-[#f5f5f7] text-neutral-900">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
