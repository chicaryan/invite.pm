import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ryan Jr. A. Chica | Ethical Hacking Educator & AI Systems Architect",
  description:
    "Resource Speaker specializing in Ethical Hacking, Cybersecurity Education, and AI Tools Mastery. From securing local government systems to empowering individuals and organizations in the digital age.",
  keywords: [
    "ethical hacking",
    "cybersecurity educator",
    "AI tools mastery",
    "resource speaker",
    "government IT",
    "digital security",
    "Philippines",
  ],
  authors: [{ name: "Ryan Jr. A. Chica" }],
  openGraph: {
    title: "Ryan Jr. A. Chica | Ethical Hacking Educator & AI Systems Architect",
    description: "From securing local government systems to teaching you ethical hacking and mastering personal AI tools.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">{children}</body>
    </html>
  );
}
