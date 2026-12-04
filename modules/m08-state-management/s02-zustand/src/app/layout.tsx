import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Todos",
  description: "M08-E02 - Todo app with Zustand",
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
