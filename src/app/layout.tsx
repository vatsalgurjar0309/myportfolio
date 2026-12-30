import type { Metadata } from "next";
import "@fontsource-variable/inter";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
import "./fonts.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vatsal Gurjar — UI/UX Designer, Web & AI/ML Engineer, Content Writer",
  description:
    "Portfolio of Vatsal Gurjar — UI/UX Designer, Full-Stack Web & AI/ML Developer, DevOps Enthusiast, and Content Writer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
