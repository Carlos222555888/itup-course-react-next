import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Tea Shop",
  description: "M09-E02 - Testing a product catalog",
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
