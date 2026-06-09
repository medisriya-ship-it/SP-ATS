import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SprintPark Recruit | ATS",
  description: "AI-powered recruitment operating system inside SprintPark OneOps Platform"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
