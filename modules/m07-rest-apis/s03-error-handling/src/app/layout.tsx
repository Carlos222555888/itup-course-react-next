import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "System Status",
  description: "M07-E03 - System status dashboard",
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
