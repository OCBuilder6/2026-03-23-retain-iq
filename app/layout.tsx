import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RetainIQ — Stop Churn Before It Starts",
  description: "Predict customer churn, score account health, and get AI-generated intervention playbooks — built for B2B SaaS customer success teams.",
  openGraph: {
    title: "RetainIQ — Stop Churn Before It Starts",
    description: "Predict customer churn, score account health, and get AI-generated intervention playbooks.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
