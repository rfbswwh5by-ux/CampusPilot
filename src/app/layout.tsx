import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CampusPilot | Your college, organized",
  description: "Your academic, financial, and everyday college life in one place."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
