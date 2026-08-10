import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Natroceutics",
  description:
    "Enhancing your experience of health through nature-based therapeutics and nutrition.",
  icons: {
    icon: "/seo/favicon.png",
    apple: "/seo/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
