import type { Metadata } from "next";
import { Space_Grotesk, Montserrat } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: 'swap',
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["700"], // Bold
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Junction - Push the Boundaries of Technology",
  description: "Join the global tech ecosystem where creators, innovators, and tech enthusiasts come together to build revolutionary solutions. Organize hackathons, workshops, and tech events.",
  keywords: ["hackathon", "tech events", "innovation", "developers", "tech community", "Junction"],
  authors: [{ name: "Junction" }],
  openGraph: {
    title: "Junction - Push the Boundaries of Technology",
    description: "Creating an ecosystem that pushes the boundaries of technology.",
    type: "website",
    locale: "en_US",
    siteName: "Junction",
  },
  twitter: {
    card: "summary_large_image",
    title: "Junction - Push the Boundaries of Technology",
    description: "Creating an ecosystem that pushes the boundaries of technology.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${spaceGrotesk.variable} ${montserrat.variable} antialiased`}>
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
