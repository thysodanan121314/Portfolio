import type { Metadata } from "next";
import "./globals.css";
import profile from "@/config/profile";

export const metadata: Metadata = {
  title: `${profile.name} | Computer Science Student & Aspiring Full-Stack Developer`,
  description:
    "Portfolio of a Computer Science student at Royal University of Phnom Penh, sharing full-stack development projects, technical skills, and ways to get in touch.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
