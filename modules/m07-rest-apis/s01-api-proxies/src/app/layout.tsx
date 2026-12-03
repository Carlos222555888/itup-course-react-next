import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Weather Dashboard",
  description: "M07-E01 - Dashboard with API proxies",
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
