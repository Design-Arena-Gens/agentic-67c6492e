import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://agentic-67c6492e.vercel.app"),
  title: "Data Storage Security in Private Cloud – Case Study",
  description:
    "A 10-page academic case study on data storage security in private cloud environments aligned with the SPPU Cloud Computing syllabus.",
  authors: [{ name: "SPPU Cloud Computing Case Study Team" }],
  openGraph: {
    title: "Data Storage Security in Private Cloud – Case Study",
    type: "article",
    description:
      "Detailed academic report covering objectives, architecture, implementation, analysis, and references for private cloud storage security.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-slate-100 text-slate-900">
        <div className="bg-slate-200 py-3 text-center text-sm font-semibold uppercase tracking-widest text-slate-700">
          Savitribai Phule Pune University · Cloud Computing Case Study
        </div>
        {children}
      </body>
    </html>
  );
}
