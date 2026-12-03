import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Reading Dashboard",
  description: "M08-E01 - Personal reading dashboard",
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
