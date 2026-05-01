import { Fredoka, DM_Sans } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Shreesh Patil — Computer Engineer | ML & Security Researcher",
  description:
    "Portfolio of Shreesh Patil — B.Tech Computer Engineering at SPIT. Building production ML systems, cryptographic protocols, and full-stack applications. Explore projects in RAG systems, zero-knowledge proofs, and secure infrastructure.",
  keywords: [
    "Shreesh Patil", "Computer Engineering", "SPIT", "ML Systems",
    "RAG", "Zero Knowledge Proofs", "Full Stack", "Security",
    "Portfolio", "LEGO", "Interactive"
  ],
  openGraph: {
    title: "Shreesh Patil — Engineer & Researcher",
    description: "Building intelligent, secure systems — one brick at a time.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fredoka.variable} ${dmSans.variable}`}>
      <head>
        <meta name="theme-color" content="#0D0D0D" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>{children}</body>
    </html>
  );
}
