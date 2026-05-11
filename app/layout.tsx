import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GDPR Email List Compliance Checker",
  description: "Audit email lists for GDPR compliance violations. Scan marketing lists, validate consent records, and generate detailed compliance reports."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="173184ac-fa82-42d7-b5ab-69f724c5ae00"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] min-h-screen antialiased">{children}</body>
    </html>
  );
}
