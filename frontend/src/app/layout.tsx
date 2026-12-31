import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SpecBridge — Project Request Review, With Proof",
  description:
    "Paste a client project request to separate confirmed requirements, unclear wording, and missing decisions with verbatim quoted evidence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
