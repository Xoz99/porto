import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Andrian Adi Wahyono — Full Stack Developer",
  description:
    "Founder Nusa Mesh · Full Stack Developer · Build AI systems, web apps & tools end-to-end — from frontend to backend, model to deployment.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@400;500&family=Syne:wght@400;500;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
